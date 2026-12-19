<?php

namespace App\Http\Controllers;

use App\Services\Audit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class QcController extends Controller
{
    /** Mandatory checklists per product family (from the QC specification). */
    const CHECKLISTS = [
        'wire_harness' => ['Continuity test', 'Correct pin mapping', 'Connector locking verification', 'Wire colour verification', 'Insulation inspection', 'Length measurement', 'Visual inspection'],
        'led_lamp' => ['Lighting functionality', 'Colour verification', 'Voltage verification', 'Physical inspection'],
        'horn_buzzer' => ['Sound functionality', 'Electrical connection verification', 'Fuse inspection', 'Physical inspection'],
    ];

    public function checklists()
    {
        return $this->ok(self::CHECKLISTS);
    }

    public function index(Request $r)
    {
        $q = DB::table('qc_inspections as q')->join('products as p', 'p.id', '=', 'q.product_id')->join('users as u', 'u.id', '=', 'q.inspector_id')
            ->select('q.*', 'p.sku', 'p.name as product_name', 'u.name as inspector')->orderByDesc('q.id');
        return $this->paginated($q->paginate(20), function ($x) { $x->checklist = json_decode($x->checklist, true); return $x; });
    }

    public function store(Request $r)
    {
        $d = $r->validate(['product_id' => 'required|exists:products,id', 'batch_id' => 'nullable|exists:production_batches,id',
            'qty_inspected' => 'required|integer|min:1', 'qty_passed' => 'required|integer|min:0', 'qty_failed' => 'required|integer|min:0',
            'qty_rework' => 'required|integer|min:0', 'checklist' => 'required|array|min:1', 'comments' => 'nullable|string']);
        if ($d['qty_passed'] + $d['qty_failed'] + $d['qty_rework'] !== $d['qty_inspected']) throw new \DomainException('Passed + failed + rework must equal inspected quantity');
        $result = $d['qty_failed'] > 0 && $d['qty_passed'] == 0 ? 'failed' : ($d['qty_rework'] > 0 || $d['qty_failed'] > 0 ? 'rework_required' : 'passed');
        if ($d['qty_passed'] > 0 && collect($d['checklist'])->contains(false)) throw new \DomainException('Cannot pass units while a checklist item is marked failed');
        $id = DB::table('qc_inspections')->insertGetId(['product_id' => $d['product_id'], 'batch_id' => $d['batch_id'] ?? null, 'qty_inspected' => $d['qty_inspected'],
            'qty_passed' => $d['qty_passed'], 'qty_failed' => $d['qty_failed'], 'qty_rework' => $d['qty_rework'], 'result' => $result,
            'checklist' => json_encode($d['checklist']), 'comments' => $d['comments'] ?? null, 'inspector_id' => $r->user()->id, 'created_at' => now(), 'updated_at' => now()]);
        Audit::log('qc.inspect', 'qc', $id, ['result' => $result]);
        return $this->ok(['id' => $id, 'result' => $result], 'Inspection recorded', 201);
    }

    /** Approval releases the PASSED quantity for dispatch (partial approval supported). Runs once per inspection. */
    public function approve($id)
    {
        DB::transaction(function () use ($id) {
            $q = DB::table('qc_inspections')->where('id', $id)->lockForUpdate()->first();
            if (!$q) throw new \DomainException('Inspection not found');
            if ($q->approved_at) throw new \DomainException('Inspection already approved');
            if ($q->qty_passed < 1) throw new \DomainException('No passed quantity to approve');
            $inv = DB::table('inventory_items')->where('product_id', $q->product_id)->lockForUpdate()->first();
            if (!$inv || $inv->qc_approved + $q->qty_passed > $inv->on_hand) throw new \DomainException('Approved quantity cannot exceed finished-goods stock on hand');
            DB::table('inventory_items')->where('id', $inv->id)->increment('qc_approved', $q->qty_passed);
            DB::table('qc_inspections')->where('id', $id)->update(['approved_at' => now(), 'updated_at' => now()]);
        });
        Audit::log('qc.approve', 'qc', $id);
        return $this->ok(null, 'Quantity approved for dispatch');
    }
}
