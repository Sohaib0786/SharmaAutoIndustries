<?php

namespace App\Http\Controllers;

use App\Services\Audit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class RfqController extends Controller
{
    const STATUSES = ['submitted', 'under_technical_review', 'clarification_required', 'quotation_prepared',
        'quotation_sent', 'negotiation', 'approved', 'rejected', 'converted_to_order'];

    private function scoped(Request $r)
    {
        $q = DB::table('rfqs');
        if ($r->user()->role === 'DEALER') $q->where('dealer_id', $r->user()->dealer_id); // dealers only see own RFQs
        return $q;
    }

    public function index(Request $r)
    {
        $q = $this->scoped($r)->orderByDesc('id');
        if ($s = $r->query('status')) $q->where('status', $s);
        return $this->paginated($q->paginate(20), function ($x) {
            $x->configuration = json_decode($x->configuration, true);
            $x->commercial = json_decode($x->commercial, true);
            return $x;
        });
    }

    public function show(Request $r, $id)
    {
        $rfq = $this->scoped($r)->where('id', $id)->first();
        if (!$rfq) return response()->json(['success' => false, 'message' => 'RFQ not found'], 404);
        $rfq->configuration = json_decode($rfq->configuration, true);
        $rfq->commercial = json_decode($rfq->commercial, true);
        $rfq->attachments = DB::table('rfq_attachments')->where('rfq_id', $id)->get(['id', 'original_name', 'mime', 'size']);
        $rfq->quotations = DB::table('quotations')->where('rfq_id', $id)->get();
        if ($r->user()->role === 'DEALER') unset($rfq->internal_notes);
        return $this->ok($rfq);
    }

    public function store(Request $r)
    {
        $d = $r->validate([
            'project_name' => 'required|string|max:160', 'company_name' => 'required|string|max:160',
            'contact_person' => 'required|string|max:120', 'email' => 'required|email', 'phone' => 'nullable|string|max:20',
            'expected_delivery' => 'nullable|date|after:today',
            'configuration' => 'required|array', 'configuration.harness_type' => 'required|string',
            'configuration.number_of_wires' => 'required|integer|min:1|max:500',
            'configuration.cable_length_mm' => 'nullable|numeric|min:1',
            'commercial' => 'required|array', 'commercial.target_quantity' => 'required|integer|min:1',
        ]);
        $id = DB::table('rfqs')->insertGetId([
            'rfq_no' => 'TMP', 'dealer_id' => $r->user()->dealer_id, 'user_id' => $r->user()->id,
            'project_name' => $d['project_name'], 'company_name' => $d['company_name'], 'contact_person' => $d['contact_person'],
            'email' => $d['email'], 'phone' => $d['phone'] ?? null, 'expected_delivery' => $d['expected_delivery'] ?? null,
            'configuration' => json_encode($d['configuration']), 'commercial' => json_encode($d['commercial']),
            'created_at' => now(), 'updated_at' => now(),
        ]);
        $no = sprintf('RFQ-%s-%04d', now()->format('Y'), $id);
        DB::table('rfqs')->where('id', $id)->update(['rfq_no' => $no]);
        Audit::log('rfq.create', 'rfq', $id);
        return $this->ok(['id' => $id, 'rfq_no' => $no], 'RFQ submitted', 201);
    }

    /** Staff: status, assignment, notes. Dealer: may only negotiate/approve/reject a sent quotation. */
    public function update(Request $r, $id)
    {
        $rfq = $this->scoped($r)->where('id', $id)->first();
        if (!$rfq) return response()->json(['success' => false, 'message' => 'RFQ not found'], 404);
        if ($r->user()->role === 'DEALER') {
            $d = $r->validate(['status' => ['required', Rule::in(['negotiation', 'approved', 'rejected'])]]);
            if ($rfq->status !== 'quotation_sent' && $rfq->status !== 'negotiation') throw new \DomainException('No quotation to respond to yet');
        } else {
            if ($r->user()->role !== 'ADMIN') return response()->json(['success' => false, 'message' => 'Forbidden'], 403);
            $d = $r->validate(['status' => ['sometimes', Rule::in(self::STATUSES)], 'assigned_to' => 'nullable|exists:users,id',
                'internal_notes' => 'nullable|string', 'lead_time_days' => 'nullable|integer|min:1']);
        }
        DB::table('rfqs')->where('id', $id)->update($d + ['updated_at' => now()]);
        Audit::log('rfq.update', 'rfq', $id, $d);
        return $this->ok(null, 'RFQ updated');
    }

    public function attach(Request $r, $id)
    {
        $rfq = $this->scoped($r)->where('id', $id)->first();
        if (!$rfq) return response()->json(['success' => false, 'message' => 'RFQ not found'], 404);
        // Whitelist of extensions: wiring diagrams, PDFs, images, CAD. Size cap 10 MB.
        $r->validate(['file' => 'required|file|max:10240|mimes:pdf,jpg,jpeg,png,dwg,dxf,step,stp,zip']);
        $f = $r->file('file');
        $path = $f->store("rfq/$id", 'local'); // private disk – never publicly served
        DB::table('rfq_attachments')->insert(['rfq_id' => $id, 'original_name' => $f->getClientOriginalName(), 'path' => $path,
            'mime' => $f->getClientMimeType(), 'size' => $f->getSize(), 'created_at' => now(), 'updated_at' => now()]);
        return $this->ok(null, 'Attachment uploaded', 201);
    }

    public function download(Request $r, $id, $attId)
    {
        $rfq = $this->scoped($r)->where('id', $id)->first();
        $att = DB::table('rfq_attachments')->where('id', $attId)->where('rfq_id', $id)->first();
        if (!$rfq || !$att) return response()->json(['success' => false, 'message' => 'Not found'], 404);
        return response()->download(storage_path('app/private/'.$att->path), $att->original_name);
    }

    public function quotation(Request $r, $id)
    {
        $d = $r->validate(['items' => 'required|array|min:1', 'items.*.description' => 'required|string',
            'items.*.quantity' => 'required|integer|min:1', 'items.*.unit_price' => 'required|numeric|min:0',
            'gst_rate' => 'nullable|numeric|between:0,28', 'lead_time_days' => 'required|integer|min:1', 'terms' => 'nullable|string']);
        $sub = collect($d['items'])->sum(fn ($i) => round($i['quantity'] * $i['unit_price'], 2));
        $gst = round($sub * (($d['gst_rate'] ?? 18) / 100), 2);
        DB::transaction(function () use ($id, $d, $sub, $gst, $r) {
            $qid = DB::table('quotations')->insertGetId(['quote_no' => 'TMP'.$id.microtime(true), 'rfq_id' => $id,
                'items' => json_encode($d['items']), 'subtotal' => $sub, 'gst_amount' => $gst, 'total' => $sub + $gst,
                'lead_time_days' => $d['lead_time_days'], 'terms' => $d['terms'] ?? null, 'created_by' => $r->user()->id,
                'created_at' => now(), 'updated_at' => now()]);
            DB::table('quotations')->where('id', $qid)->update(['quote_no' => sprintf('QT-%s-%04d', now()->format('Y'), $qid)]);
            DB::table('rfqs')->where('id', $id)->update(['status' => 'quotation_sent', 'quoted_amount' => $sub + $gst,
                'lead_time_days' => $d['lead_time_days'], 'updated_at' => now()]);
        });
        Audit::log('rfq.quotation', 'rfq', $id, ['total' => $sub + $gst]);
        return $this->ok(['subtotal' => $sub, 'gst' => $gst, 'total' => $sub + $gst], 'Quotation created', 201);
    }
}
