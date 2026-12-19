<?php

namespace App\Http\Controllers;

use App\Services\Audit;
use App\Services\InventoryService;
use App\Services\PricingService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    private function scoped(Request $r)
    {
        $q = DB::table('orders');
        if ($r->user()->role === 'DEALER') $q->where('dealer_id', $r->user()->dealer_id);
        return $q;
    }

    public function index(Request $r)
    {
        $q = $this->scoped($r)->orderByDesc('id');
        if ($s = $r->query('status')) $q->where('status', $s);
        return $this->paginated($q->paginate(20));
    }

    public function show(Request $r, $id)
    {
        $o = $this->scoped($r)->where('id', $id)->first();
        if (!$o) return response()->json(['success' => false, 'message' => 'Order not found'], 404);
        $o->items = DB::table('order_items')->where('order_id', $id)->get();
        $o->shipments = DB::table('shipments')->where('order_id', $id)->get();
        $o->invoices = DB::table('invoices')->where('order_id', $id)->get();
        return $this->ok($o);
    }

    public function store(Request $r)
    {
        if ($r->user()->role !== 'DEALER') throw new \DomainException('Only dealer accounts can place wholesale orders');
        $d = $r->validate([
            'items' => 'required|array|min:1|max:100', 'items.*.product_id' => 'required|integer|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
            'billing_name' => 'required|string|max:160', 'gstin' => ['nullable', 'regex:/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/'],
            'billing_address' => 'nullable|string', 'shipping_address' => 'required|string', 'po_number' => 'nullable|string|max:40',
            'delivery_instructions' => 'nullable|string', 'payment_terms' => 'nullable|string|max:60', 'notes' => 'nullable|string',
        ]);
        $order = $this->create($r->user(), $d);
        Audit::log('order.create', 'order', $order['id'], ['total' => $order['total']]);
        return $this->ok($order, 'Order placed – awaiting approval', 201);
    }

    /**
     * Builds an order entirely from server data: prices (with tiers), MOQ, stock, GST, shipping.
     * Stock is soft-reserved for the in-stock portion; the rest must be made to order.
     */
    private function create($user, array $d): array
    {
        return DB::transaction(function () use ($user, $d) {
            $lines = [];
            $sub = $gst = 0.0;
            // merge duplicate product lines
            $qtys = [];
            foreach ($d['items'] as $i) $qtys[$i['product_id']] = ($qtys[$i['product_id']] ?? 0) + (int) $i['quantity'];
            ksort($qtys);   // consistent lock order avoids deadlocks
            foreach ($qtys as $pid => $qty) {
                $p = DB::table('products')->where('id', $pid)->where('status', 'active')->whereNull('deleted_at')->first();
                if (!$p) throw new \DomainException("Product $pid is not available");
                if ($qty < $p->moq) throw new \DomainException("{$p->sku}: minimum order quantity is {$p->moq}");
                $inv = DB::table('inventory_items')->where('product_id', $pid)->lockForUpdate()->first();
                $avail = $inv ? max(0, InventoryService::available($inv)) : 0;
                if ($qty > $avail && !$p->made_to_order) throw new \DomainException("{$p->sku}: only ".(int) $avail.' units in stock');
                $reserve = (int) min($qty, $avail);
                if ($inv && $reserve > 0) DB::table('inventory_items')->where('id', $inv->id)->increment('reserved', $reserve);
                $price = PricingService::unitPrice($pid, (float) $p->base_price, $qty);
                $line = round($price * $qty, 2);
                $sub += $line;
                $gst += round($line * $p->gst_rate / 100, 2);
                $lines[] = ['product_id' => $pid, 'sku' => $p->sku, 'name' => $p->name, 'quantity' => $qty, 'reserved_qty' => $reserve,
                    'unit_price' => $price, 'gst_rate' => $p->gst_rate, 'line_total' => $line];
            }
            $ship = PricingService::shipping($sub);
            $dealer = DB::table('dealers')->where('id', $user->dealer_id)->first();
            $id = DB::table('orders')->insertGetId([
                'order_no' => 'TMP'.microtime(true), 'dealer_id' => $user->dealer_id, 'user_id' => $user->id, 'status' => 'pending_approval',
                'subtotal' => $sub, 'gst_amount' => $gst, 'shipping_amount' => $ship, 'total' => $sub + $gst + $ship,
                'billing_name' => $d['billing_name'], 'gstin' => $d['gstin'] ?? $dealer->gstin, 'billing_address' => $d['billing_address'] ?? $dealer->billing_address,
                'shipping_address' => $d['shipping_address'], 'po_number' => $d['po_number'] ?? null,
                'delivery_instructions' => $d['delivery_instructions'] ?? null, 'payment_terms' => $d['payment_terms'] ?? $dealer->payment_terms,
                'notes' => $d['notes'] ?? null, 'created_at' => now(), 'updated_at' => now(),
            ]);
            $no = sprintf('SA-ORD-%s-%04d', now()->format('Y'), $id);
            DB::table('orders')->where('id', $id)->update(['order_no' => $no]);
            foreach ($lines as $l) DB::table('order_items')->insert($l + ['order_id' => $id]);
            return ['id' => $id, 'order_no' => $no, 'subtotal' => $sub, 'gst_amount' => $gst, 'shipping_amount' => $ship, 'total' => $sub + $gst + $ship];
        });
    }

    public function approve($id)
    {
        $n = DB::table('orders')->where('id', $id)->where('status', 'pending_approval')
            ->update(['status' => 'confirmed', 'approved_by' => auth()->id(), 'approved_at' => now(), 'updated_at' => now()]);
        if (!$n) throw new \DomainException('Order is not pending approval');
        Audit::log('order.approve', 'order', $id);
        return $this->ok(null, 'Order approved');
    }

    public function setStatus(Request $r, $id)
    {
        $d = $r->validate(['status' => 'required|in:in_production,ready_for_dispatch,delivered,cancelled']);
        DB::transaction(function () use ($id, $d) {
            $items = DB::table('order_items')->where('order_id', $id)->get();
            if ($d['status'] === 'cancelled') {
                // release soft reservations that were never dispatched
                foreach ($items as $it) {
                    $rel = max(0, $it->reserved_qty - $it->dispatched_qty);
                    if ($rel) DB::table('inventory_items')->where('product_id', $it->product_id)->decrement('reserved', $rel);
                }
            }
            DB::table('orders')->where('id', $id)->update(['status' => $d['status'], 'updated_at' => now()]);
        });
        Audit::log('order.status', 'order', $id, $d);
        return $this->ok(null, 'Status updated');
    }

    /** Partial dispatch. Only QC-approved quantity may leave the factory. */
    public function dispatch(Request $r, $id)
    {
        $d = $r->validate(['items' => 'required|array|min:1', 'items.*.order_item_id' => 'required|integer', 'items.*.quantity' => 'required|integer|min:1',
            'carrier' => 'nullable|string|max:80', 'tracking_ref' => 'nullable|string|max:80']);
        $result = DB::transaction(function () use ($d, $id, $r) {
            $order = DB::table('orders')->where('id', $id)->lockForUpdate()->first();
            if (!$order || !in_array($order->status, ['confirmed', 'in_production', 'ready_for_dispatch', 'partially_dispatched'], true)) {
                throw new \DomainException('Order cannot be dispatched in its current status');
            }
            $sid = DB::table('shipments')->insertGetId(['shipment_no' => 'TMP'.microtime(true), 'order_id' => $id, 'carrier' => $d['carrier'] ?? null,
                'tracking_ref' => $d['tracking_ref'] ?? null, 'created_by' => $r->user()->id, 'dispatched_at' => now()]);
            $shNo = sprintf('SHP-%s-%04d', now()->format('Y'), $sid);
            DB::table('shipments')->where('id', $sid)->update(['shipment_no' => $shNo]);
            $sub = $gst = 0.0;
            foreach ($d['items'] as $row) {
                $it = DB::table('order_items')->where('id', $row['order_item_id'])->where('order_id', $id)->lockForUpdate()->first();
                if (!$it) throw new \DomainException('Invalid order line');
                $qty = (int) $row['quantity'];
                if ($qty > $it->quantity - $it->dispatched_qty) throw new \DomainException("{$it->sku}: exceeds remaining quantity");
                $inv = DB::table('inventory_items')->where('product_id', $it->product_id)->lockForUpdate()->first();
                if (!$inv || $inv->qc_approved < $qty) throw new \DomainException("{$it->sku}: only ".(int) ($inv->qc_approved ?? 0).' QC-approved units available');
                InventoryService::move($inv->id, 'DISPATCH', 0, $qty, 'shipment', $shNo, "Order {$order->order_no}", $r->user()->id);
                DB::table('inventory_items')->where('id', $inv->id)->update([
                    'qc_approved' => DB::raw("qc_approved - $qty"), 'reserved' => DB::raw("GREATEST(reserved - $qty, 0)")]);
                DB::table('order_items')->where('id', $it->id)->increment('dispatched_qty', $qty);
                DB::table('shipment_items')->insert(['shipment_id' => $sid, 'order_item_id' => $it->id, 'quantity' => $qty]);
                $line = round($it->unit_price * $qty, 2);
                $sub += $line;
                $gst += round($line * $it->gst_rate / 100, 2);
            }
            $iid = DB::table('invoices')->insertGetId(['invoice_no' => 'TMP'.microtime(true), 'order_id' => $id, 'shipment_id' => $sid, 'type' => 'gst',
                'subtotal' => $sub, 'gst_amount' => $gst, 'total' => $sub + $gst, 'issued_at' => now()]);
            DB::table('invoices')->where('id', $iid)->update(['invoice_no' => sprintf('INV-%s-%04d', now()->format('Y'), $iid)]);
            $left = DB::table('order_items')->where('order_id', $id)->whereColumn('dispatched_qty', '<', 'quantity')->exists();
            DB::table('orders')->where('id', $id)->update(['status' => $left ? 'partially_dispatched' : 'dispatched', 'updated_at' => now()]);
            return ['shipment_no' => $shNo, 'invoice_id' => $iid];
        });
        Audit::log('order.dispatch', 'order', $id, $result);
        return $this->ok($result, 'Shipment recorded', 201);
    }

    public function reorder(Request $r, $id)
    {
        $o = $this->scoped($r)->where('id', $id)->first();
        if (!$o) return response()->json(['success' => false, 'message' => 'Order not found'], 404);
        $items = DB::table('order_items')->where('order_id', $id)->get(['product_id', 'quantity'])->map(fn ($i) => (array) $i)->all();
        $new = $this->create($r->user(), ['items' => $items, 'billing_name' => $o->billing_name, 'gstin' => $o->gstin,
            'billing_address' => $o->billing_address, 'shipping_address' => $o->shipping_address, 'payment_terms' => $o->payment_terms]);
        Audit::log('order.reorder', 'order', $new['id'], ['from' => $id]);
        return $this->ok($new, 'Reorder placed', 201);
    }

    /** Printable HTML invoice / proforma (use browser "Save as PDF"). Swap in dompdf for server-side PDFs. */
    public function invoice(Request $r, $id)
    {
        $o = $this->scoped($r)->where('id', $id)->first();
        if (!$o) return response()->json(['success' => false, 'message' => 'Order not found'], 404);
        $items = DB::table('order_items')->where('order_id', $id)->get();
        $inv = DB::table('invoices')->where('order_id', $id)->orderByDesc('id')->first();
        $title = $inv ? "GST Invoice {$inv->invoice_no}" : "Proforma Invoice {$o->order_no}";
        $rows = '';
        foreach ($items as $i) {
            $rows .= '<tr><td>'.e($i->sku).'</td><td>'.e($i->name).'</td><td align=right>'.$i->quantity.'</td><td align=right>'
                .number_format($i->unit_price, 2).'</td><td align=right>'.number_format($i->line_total, 2).'</td></tr>';
        }
        $html = '<html><head><meta charset="utf-8"><title>'.e($title).'</title><style>body{font-family:Arial;padding:32px;color:#172B3A}'
            .'table{width:100%;border-collapse:collapse}td,th{border-bottom:1px solid #ddd;padding:8px;font-size:13px;text-align:left}h1{color:#10243A}</style></head><body>'
            .'<h1>Sharma Auto Industries</h1><h2>'.e($title).'</h2><p>Bill to: '.e($o->billing_name).'<br>GSTIN: '.e($o->gstin ?? '-').'<br>PO: '.e($o->po_number ?? '-').'</p>'
            .'<table><tr><th>SKU</th><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr>'.$rows.'</table>'
            .'<p align=right>Subtotal: ₹'.number_format($o->subtotal, 2).'<br>GST: ₹'.number_format($o->gst_amount, 2).'<br>Shipping: ₹'.number_format($o->shipping_amount, 2)
            .'<br><b>Total: ₹'.number_format($o->total, 2).'</b></p><p style="font-size:11px;color:#64748B">Demo document generated from demo data.</p></body></html>';
        return response($html, 200, ['Content-Type' => 'text/html; charset=utf-8']);
    }
}
