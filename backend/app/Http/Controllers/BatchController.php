<?php

namespace App\Http\Controllers;

use App\Services\Audit;
use App\Services\InventoryService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BatchController extends Controller
{
    public function index(Request $r)
    {
        $q = DB::table('production_batches as b')->join('products as p', 'p.id', '=', 'b.product_id')
            ->select('b.*', 'p.sku', 'p.name as product_name')->orderByDesc('b.id');
        if ($s = $r->query('status')) $q->where('b.status', $s);
        return $this->paginated($q->paginate(20));
    }

    public function store(Request $r)
    {
        $d = $r->validate(['product_id' => 'required|exists:products,id', 'target_qty' => 'required|integer|min:1',
            'production_order_id' => 'nullable|exists:production_orders,id', 'shift' => 'nullable|string|max:20',
            'operator' => 'nullable|string|max:120', 'workstation' => 'nullable|string|max:80', 'notes' => 'nullable|string']);
        $bom = DB::table('bom_headers')->where('product_id', $d['product_id'])->where('status', 'approved')->first();
        if (!$bom) throw new \DomainException('No approved BOM exists for this product');
        $id = DB::table('production_batches')->insertGetId($d + ['batch_no' => 'TMP'.microtime(true), 'bom_id' => $bom->id,
            'started_at' => now(), 'created_at' => now(), 'updated_at' => now()]);
        $no = sprintf('BATCH-%s-%04d', now()->format('Ymd'), $id);
        DB::table('production_batches')->where('id', $id)->update(['batch_no' => $no]);
        Audit::log('batch.create', 'batch', $id);
        return $this->ok(['id' => $id, 'batch_no' => $no, 'bom_version' => $bom->version], 'Batch started', 201);
    }

    public function orders()
    {
        return $this->ok(DB::table('production_orders as o')->join('products as p', 'p.id', '=', 'o.product_id')
            ->select('o.*', 'p.sku', 'p.name as product_name')->orderByDesc('o.id')->get());
    }

    public function storeOrder(Request $r)
    {
        $d = $r->validate(['product_id' => 'required|exists:products,id', 'target_qty' => 'required|integer|min:1', 'planned_start' => 'nullable|date',
            'expected_completion' => 'nullable|date', 'operator' => 'nullable|string', 'supervisor' => 'nullable|string', 'priority' => 'in:low,normal,high,urgent']);
        $bom = DB::table('bom_headers')->where('product_id', $d['product_id'])->where('status', 'approved')->first();
        if (!$bom) throw new \DomainException('No approved BOM exists for this product');
        $id = DB::table('production_orders')->insertGetId($d + ['po_no' => 'TMP'.microtime(true), 'bom_id' => $bom->id, 'created_at' => now(), 'updated_at' => now()]);
        DB::table('production_orders')->where('id', $id)->update(['po_no' => sprintf('PRD-%s-%04d', now()->format('Y'), $id)]);
        return $this->ok(['id' => $id], 'Production order created', 201);
    }

    /**
     * Completes a batch ATOMICALLY:
     *  1. lock the batch row; if already completed return it (idempotent – no double deduction)
     *  2. for each BOM component: consumption = qty * produced, wastage = consumption * wastage%
     *  3. validate stock, write two ledger rows per component (consumption, wastage)
     *  4. add accepted finished goods to stock + ledger
     * Any failure (e.g. short stock) rolls the whole thing back.
     */
    public function complete(Request $r, $id)
    {
        $d = $r->validate(['produced_qty' => 'required|integer|min:1', 'accepted_qty' => 'required|integer|min:0',
            'rejected_qty' => 'required|integer|min:0', 'scrap_qty' => 'nullable|integer|min:0', 'notes' => 'nullable|string']);
        if ($d['accepted_qty'] + $d['rejected_qty'] > $d['produced_qty']) throw new \DomainException('Accepted + rejected cannot exceed produced quantity');

        $out = DB::transaction(function () use ($d, $id, $r) {
            $b = DB::table('production_batches')->where('id', $id)->lockForUpdate()->first();
            if (!$b) throw new \DomainException('Batch not found');
            if ($b->status === 'completed') return ['already_completed' => true, 'batch_no' => $b->batch_no];
            if ($b->status !== 'in_progress') throw new \DomainException('Batch is not in progress');

            $uid = $r->user()->id;
            $components = DB::table('bom_items')->where('bom_id', $b->bom_id)->get();
            // Pre-validate all components so the error message lists what is short.
            $short = [];
            foreach ($components as $c) {
                $need = $c->quantity * $d['produced_qty'] * (1 + $c->wastage_pct / 100);
                $item = DB::table('inventory_items')->where('id', $c->component_item_id)->lockForUpdate()->first();
                if (InventoryService::available($item) + 0.0005 < $need) $short[] = "{$item->sku} (need ".round($need, 3).', free '.round(InventoryService::available($item), 3).')';
            }
            if ($short) throw new \DomainException('Insufficient raw material: '.implode('; ', $short));

            foreach ($components as $c) {
                $used = round($c->quantity * $d['produced_qty'], 3);
                $waste = round($used * $c->wastage_pct / 100, 3);
                InventoryService::move($c->component_item_id, 'PRODUCTION_CONSUMPTION', 0, $used, 'batch', $b->batch_no, null, $uid);
                if ($waste > 0) InventoryService::move($c->component_item_id, 'PRODUCTION_WASTAGE', 0, $waste, 'batch', $b->batch_no, 'BOM wastage allowance', $uid);
                DB::table('batch_material_consumption')->insert(['batch_id' => $id, 'inventory_item_id' => $c->component_item_id, 'consumed_qty' => $used, 'wastage_qty' => $waste]);
            }
            $fg = DB::table('inventory_items')->where('product_id', $b->product_id)->first();
            if (!$fg) {
                $p = DB::table('products')->find($b->product_id);
                $fgId = DB::table('inventory_items')->insertGetId(['sku' => $p->sku, 'name' => $p->name, 'type' => 'finished_good', 'item_group' => 'Finished Goods',
                    'product_id' => $p->id, 'created_at' => now(), 'updated_at' => now()]);
            } else $fgId = $fg->id;
            if ($d['accepted_qty'] > 0) InventoryService::move($fgId, 'PRODUCTION_OUTPUT', $d['accepted_qty'], 0, 'batch', $b->batch_no, null, $uid);

            DB::table('production_batches')->where('id', $id)->update(['status' => 'completed', 'produced_qty' => $d['produced_qty'],
                'accepted_qty' => $d['accepted_qty'], 'rejected_qty' => $d['rejected_qty'], 'scrap_qty' => $d['scrap_qty'] ?? 0,
                'notes' => $d['notes'] ?? $b->notes, 'ended_at' => now(), 'updated_at' => now()]);
            return ['already_completed' => false, 'batch_no' => $b->batch_no];
        });
        if (!$out['already_completed']) Audit::log('batch.complete', 'batch', $id, $d);
        return $this->ok($out, $out['already_completed'] ? 'Batch was already completed' : 'Batch completed, stock updated');
    }
}
