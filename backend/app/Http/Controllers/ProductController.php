<?php

namespace App\Http\Controllers;

use App\Services\Audit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ProductController extends Controller
{
    /** Public endpoint. Prices/tiers are only exposed to authenticated dealers & staff. */
    private function base()
    {
        return DB::table('products as p')
            ->join('categories as c', 'c.id', '=', 'p.category_id')
            ->leftJoin('inventory_items as i', 'i.product_id', '=', 'p.id')
            ->whereNull('p.deleted_at')
            ->select('p.*', 'c.name as category_name', 'c.slug as category_slug',
                DB::raw('COALESCE(i.on_hand - i.reserved, 0) as stock'));
    }

    private function shape($row, bool $priced): array
    {
        $a = (array) $row;
        $a['specs'] = json_decode($a['specs'] ?? '{}', true) ?: new \stdClass();
        $a['gallery'] = json_decode($a['gallery'] ?? '[]', true) ?: [];
        $stock = (float) $a['stock'];
        $a['stock'] = max(0, $stock);
        $a['availability'] = $stock > 0 ? 'in_stock' : ($a['made_to_order'] ? 'made_to_order' : 'out_of_stock');
        if (!$priced) {
            unset($a['base_price'], $a['gst_rate'], $a['stock']);
            $a['price_visible'] = false;
        } else {
            $a['price_visible'] = true;
        }
        return $a;
    }

    public function categories()
    {
        return $this->ok(DB::table('categories')->orderBy('name')->get());
    }

    public function index(Request $r)
    {
        $priced = (bool) auth('sanctum')->user();
        $q = $this->base();
        $isAdmin = auth('sanctum')->user()?->role === 'ADMIN';
        $q->where('p.status', $isAdmin && $r->query('status') === 'archived' ? 'archived' : 'active');

        if ($s = $r->query('search')) {
            $q->where(fn ($w) => $w->where('p.name', 'like', "%$s%")->orWhere('p.sku', 'like', "%$s%"));
        }
        if ($c = $r->query('category')) $q->where('c.slug', $c);
        foreach (['pin_count', 'voltage', 'wire_gauge', 'wire_color', 'lamp_color', 'connector_type', 'terminal_type'] as $f) {
            if ($v = $r->query($f)) $q->where("p.specs->$f", $v);
        }
        if ($r->query('availability') === 'in_stock') $q->whereRaw('COALESCE(i.on_hand - i.reserved,0) > 0');
        if ($priced && $r->filled('min_price')) $q->where('p.base_price', '>=', (float) $r->query('min_price'));
        if ($priced && $r->filled('max_price')) $q->where('p.base_price', '<=', (float) $r->query('max_price'));

        $sort = ['name' => 'p.name', 'sku' => 'p.sku', 'newest' => 'p.id'][$r->query('sort', 'name')] ?? 'p.name';
        $dir = $r->query('dir', 'asc') === 'desc' ? 'desc' : 'asc';
        $page = $q->orderBy($sort, $dir)->paginate(min((int) $r->query('per_page', 12), 48));
        return $this->paginated($page, fn ($row) => $this->shape($row, $priced));
    }

    public function show($id)
    {
        $priced = (bool) auth('sanctum')->user();
        $row = $this->base()->where('p.id', $id)->where('p.status', 'active')->first();
        if (!$row) return response()->json(['success' => false, 'message' => 'Product not found'], 404);
        $data = $this->shape($row, $priced);
        if ($priced) $data['tiers'] = DB::table('pricing_tiers')->where('product_id', $id)->orderBy('min_qty')->get();
        $data['related'] = $this->base()->where('p.category_id', $row->category_id)->where('p.id', '!=', $id)
            ->where('p.status', 'active')->limit(4)->get()->map(fn ($x) => $this->shape($x, $priced));
        return $this->ok($data);
    }

    private function rules(?int $id = null): array
    {
        return [
            'category_id' => 'required|exists:categories,id', 'name' => 'required|string|max:200',
            'sku' => 'required|string|max:40|unique:products,sku'.($id ? ",$id" : ''),
            'description' => 'nullable|string', 'specs' => 'nullable|array', 'image_url' => 'nullable|string|max:255',
            'base_price' => 'required|numeric|min:0', 'moq' => 'required|integer|min:1',
            'gst_rate' => 'nullable|numeric|between:0,28', 'made_to_order' => 'boolean',
            'tiers' => 'nullable|array', 'tiers.*.min_qty' => 'required_with:tiers|integer|min:1', 'tiers.*.price' => 'required_with:tiers|numeric|min:0',
        ];
    }

    public function store(Request $r)
    {
        $d = $r->validate($this->rules());
        $id = DB::transaction(function () use ($d) {
            $tiers = $d['tiers'] ?? [];
            unset($d['tiers']);
            $d['specs'] = json_encode($d['specs'] ?? []);
            $id = DB::table('products')->insertGetId($d + ['created_at' => now(), 'updated_at' => now()]);
            foreach ($tiers as $t) DB::table('pricing_tiers')->insert(['product_id' => $id] + $t);
            return $id;
        });
        Audit::log('product.create', 'product', $id);
        return $this->ok(['id' => $id], 'Product created', 201);
    }

    public function update(Request $r, $id)
    {
        $d = $r->validate($this->rules((int) $id));
        DB::transaction(function () use ($d, $id) {
            $tiers = $d['tiers'] ?? null;
            unset($d['tiers']);
            $d['specs'] = json_encode($d['specs'] ?? []);
            DB::table('products')->where('id', $id)->update($d + ['updated_at' => now()]);
            if ($tiers !== null) {
                DB::table('pricing_tiers')->where('product_id', $id)->delete();
                foreach ($tiers as $t) DB::table('pricing_tiers')->insert(['product_id' => $id] + $t);
            }
        });
        Audit::log('product.update', 'product', $id);
        return $this->ok(null, 'Product updated');
    }

    /** "Delete" archives the product so order/BOM history is preserved. */
    public function destroy($id)
    {
        DB::table('products')->where('id', $id)->update(['status' => 'archived', 'updated_at' => now()]);
        Audit::log('product.archive', 'product', $id);
        return $this->ok(null, 'Product archived');
    }

    public function inquiry(Request $r)
    {
        $d = $r->validate(['name' => 'required|string|max:120', 'email' => 'required|email', 'phone' => 'nullable|string|max:20',
            'company' => 'nullable|string|max:160', 'message' => 'required|string|max:3000']);
        DB::table('inquiries')->insert($d + ['created_at' => now(), 'updated_at' => now()]);
        return $this->ok(null, 'Thank you – our team will contact you shortly', 201);
    }
}
