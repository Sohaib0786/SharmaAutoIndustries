<?php

namespace App\Http\Controllers;

use App\Services\Audit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BomController extends Controller
{
    private function withItems($h)
    {
        $items = DB::table('bom_items as b')->join('inventory_items as i', 'i.id', '=', 'b.component_item_id')
            ->where('b.bom_id', $h->id)->get(['b.*', 'i.sku', 'i.name', 'i.unit_cost', 'i.on_hand', 'i.reserved']);
        $cost = 0;
        foreach ($items as $i) {
            $i->line_cost = round($i->quantity * (1 + $i->wastage_pct / 100) * $i->unit_cost, 4);
            $i->available = $i->on_hand - $i->reserved;
            $cost += $i->line_cost;
        }
        $h->items = $items;
        $h->estimated_cost = round($cost, 2);   // cost of ONE finished unit incl. wastage
        return $h;
    }

    public function index(Request $r)
    {
        $q = DB::table('bom_headers as h')->join('products as p', 'p.id', '=', 'h.product_id')
            ->select('h.*', 'p.sku as product_sku', 'p.name as product_name')->orderBy('p.name')->orderByDesc('h.version');
        if ($r->query('status')) $q->where('h.status', $r->query('status'));
        return $this->ok($q->get()->map(fn ($h) => $this->withItems($h)));
    }

    public function show($id)
    {
        $h = DB::table('bom_headers as h')->join('products as p', 'p.id', '=', 'h.product_id')
            ->where('h.id', $id)->select('h.*', 'p.sku as product_sku', 'p.name as product_name')->first();
        if (!$h) return response()->json(['success' => false, 'message' => 'BOM not found'], 404);
        return $this->ok($this->withItems($h));
    }

    private function rules(): array
    {
        return ['product_id' => 'required|exists:products,id', 'effective_date' => 'nullable|date', 'notes' => 'nullable|string',
            'items' => 'required|array|min:1', 'items.*.component_item_id' => 'required|exists:inventory_items,id',
            'items.*.quantity' => 'required|numeric|gt:0', 'items.*.uom' => 'nullable|string|max:10', 'items.*.wastage_pct' => 'nullable|numeric|between:0,100'];
    }

    /** Creates a NEW approved version and supersedes the previous one (full revision history). */
    private function saveVersion(array $d)
    {
        return DB::transaction(function () use ($d) {
            $ver = (int) DB::table('bom_headers')->where('product_id', $d['product_id'])->max('version') + 1;
            DB::table('bom_headers')->where('product_id', $d['product_id'])->where('status', 'approved')->update(['status' => 'superseded']);
            $id = DB::table('bom_headers')->insertGetId(['product_id' => $d['product_id'], 'version' => $ver, 'status' => 'approved',
                'effective_date' => $d['effective_date'] ?? now()->toDateString(), 'notes' => $d['notes'] ?? null, 'created_by' => auth()->id(),
                'created_at' => now(), 'updated_at' => now()]);
            foreach ($d['items'] as $i) {
                DB::table('bom_items')->insert(['bom_id' => $id, 'component_item_id' => $i['component_item_id'], 'quantity' => $i['quantity'],
                    'uom' => $i['uom'] ?? 'pcs', 'wastage_pct' => $i['wastage_pct'] ?? 0]);
            }
            return [$id, $ver];
        });
    }

    public function store(Request $r)
    {
        [$id, $ver] = $this->saveVersion($r->validate($this->rules()));
        Audit::log('bom.create', 'bom', $id, ['version' => $ver]);
        return $this->ok(['id' => $id, 'version' => $ver], 'BOM created', 201);
    }

    public function update(Request $r, $id)
    {
        $existing = DB::table('bom_headers')->where('id', $id)->first();
        if (!$existing) return response()->json(['success' => false, 'message' => 'BOM not found'], 404);
        $d = $r->validate($this->rules());
        $d['product_id'] = $existing->product_id;
        [$nid, $ver] = $this->saveVersion($d);
        Audit::log('bom.revise', 'bom', $nid, ['from' => $id, 'version' => $ver]);
        return $this->ok(['id' => $nid, 'version' => $ver], 'New BOM revision created');
    }
}
