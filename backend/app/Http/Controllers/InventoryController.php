<?php

namespace App\Http\Controllers;

use App\Services\Audit;
use App\Services\InventoryService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class InventoryController extends Controller
{
    public function index(Request $r)
    {
        $q = DB::table('inventory_items')->orderBy('name');
        if ($t = $r->query('type')) $q->where('type', $t);
        if ($g = $r->query('group')) $q->where('item_group', $g);
        if ($s = $r->query('search')) $q->where(fn ($w) => $w->where('name', 'like', "%$s%")->orWhere('sku', 'like', "%$s%"));
        $items = $q->get()->map(function ($i) {
            $i->available = round($i->on_hand - $i->reserved, 3);
            $i->value = round($i->on_hand * $i->unit_cost, 2);
            $i->status = $i->available <= 0 ? 'out_of_stock' : ($i->available <= $i->reorder_level ? 'low' : 'ok');
            return $i;
        });
        $summary = ['total_skus' => $items->count(), 'total_value' => round($items->sum('value'), 2), 'available_qty' => round($items->sum('available'), 3),
            'reserved_qty' => round($items->sum('reserved'), 3), 'low_stock' => $items->where('status', 'low')->count(), 'out_of_stock' => $items->where('status', 'out_of_stock')->count()];
        return response()->json(['success' => true, 'data' => $items->values(), 'summary' => $summary]);
    }

    public function ledger(Request $r)
    {
        $q = DB::table('inventory_ledger as l')->join('inventory_items as i', 'i.id', '=', 'l.inventory_item_id')
            ->leftJoin('users as u', 'u.id', '=', 'l.performed_by')->select('l.*', 'i.sku', 'i.name as item_name', 'u.name as performed_by_name')->orderByDesc('l.id');
        if ($r->query('item_id')) $q->where('l.inventory_item_id', $r->query('item_id'));
        if ($r->query('type')) $q->where('l.type', $r->query('type'));
        return $this->paginated($q->paginate(30));
    }

    /** Manual movements. Every one creates a ledger entry – there is no other way to change stock. */
    public function adjust(Request $r)
    {
        $d = $r->validate(['inventory_item_id' => 'required|exists:inventory_items,id',
            'type' => 'required|in:GOODS_RECEIVED,ADJUSTMENT_IN,ADJUSTMENT_OUT,SCRAP,STOCK_RETURN',
            'quantity' => 'required|numeric|gt:0', 'reference_no' => 'nullable|string|max:40', 'notes' => 'required|string|max:500']);
        $in = in_array($d['type'], ['GOODS_RECEIVED', 'ADJUSTMENT_IN', 'STOCK_RETURN'], true);
        $row = DB::transaction(fn () => InventoryService::move($d['inventory_item_id'], $d['type'], $in ? $d['quantity'] : 0, $in ? 0 : $d['quantity'],
            'manual', $d['reference_no'] ?? null, $d['notes'], $r->user()->id));
        Audit::log('inventory.adjust', 'inventory_item', $d['inventory_item_id'], $d);
        return $this->ok(['balance' => $row->on_hand], 'Stock updated', 201);
    }

    public function lowStock()
    {
        $rows = DB::table('inventory_items')->whereRaw('(on_hand - reserved) <= reorder_level')->where('type', '!=', 'finished_good')->get()->map(function ($i) {
            $i->available = round($i->on_hand - $i->reserved, 3);
            $i->suggested_reorder_qty = max((float) $i->reorder_qty, round($i->reorder_level * 2 - $i->available, 3));
            return $i;
        });
        return $this->ok($rows);
    }
}
