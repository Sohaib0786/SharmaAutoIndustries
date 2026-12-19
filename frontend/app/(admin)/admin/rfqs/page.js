'use client';
import { useState } from 'react';
import { Badge, Button, Card, DataTable, ErrorBox, Field, Modal, PageHeader } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { api } from '@/lib/api';
import { useApp } from '@/context/Providers';
import { date, label, money } from '@/lib/utils';

const STATUSES = ['submitted', 'under_technical_review', 'clarification_required', 'quotation_prepared', 'quotation_sent', 'negotiation', 'approved', 'rejected', 'converted_to_order'];

export default function AdminRfqs() {
  const { user, toast } = useApp();
  const { data, loading, error, reload } = useApi('/rfqs');
  const [sel, setSel] = useState(null);
  const [q, setQ] = useState({ description: '', quantity: 1, unit_price: 0, lead_time_days: 21 });
  const isAdmin = user?.role === 'ADMIN';
  const open = async (id) => setSel((await api(`/rfqs/${id}`)).data);
  const setStatus = async (status) => { try { await api(`/rfqs/${sel.id}`, { method: 'PUT', body: { status } }); toast('Status updated'); setSel(null); reload(); } catch (e) { toast(e.message, 'error'); } };
  const quote = async () => {
    try { await api(`/rfqs/${sel.id}/quotation`, { method: 'POST', body: { items: [{ description: q.description || sel.project_name, quantity: +q.quantity, unit_price: +q.unit_price }], lead_time_days: +q.lead_time_days } });
      toast('Quotation sent to dealer'); setSel(null); reload(); } catch (e) { toast(e.message, 'error'); }
  };
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  return (
    <>
      <PageHeader title="RFQ management" />
      <Card><DataTable loading={loading} rows={data} columns={[{ key: 'rfq_no', label: 'RFQ' }, { key: 'project_name', label: 'Project' }, { key: 'company_name', label: 'Company' },
        { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> }, { key: 'created_at', label: 'Submitted', render: (r) => date(r.created_at) },
        { key: 'a', label: '', render: (r) => <Button size="sm" variant="outline" onClick={() => open(r.id)}>Open</Button> }]} /></Card>
      <Modal open={!!sel} onClose={() => setSel(null)} title={sel?.rfq_no} wide>{sel && <div className="space-y-4 text-sm">
        <dl className="grid gap-x-6 sm:grid-cols-2">{Object.entries({ ...sel.configuration, ...sel.commercial }).map(([k, v]) => <div key={k} className="flex justify-between border-b py-1"><dt className="text-muted">{label(k)}</dt><dd className="font-semibold">{String(v)}</dd></div>)}</dl>
        <p>Attachments: {sel.attachments.length ? sel.attachments.map((a) => a.original_name).join(', ') : 'none'}</p>
        {sel.quoted_amount && <p className="font-bold">Quoted: {money(sel.quoted_amount)}</p>}
        {isAdmin && <><Field label="Update status"><select className="input" value={sel.status} onChange={(e) => setStatus(e.target.value)}>{STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}</select></Field>
          <div className="grid gap-3 rounded-lg bg-slate-50 p-4 sm:grid-cols-4"><p className="font-bold sm:col-span-4">Prepare quotation (GST 18% added automatically)</p>
            <Field label="Description"><input className="input" value={q.description} onChange={(e) => setQ({ ...q, description: e.target.value })} /></Field>
            <Field label="Quantity"><input type="number" className="input" value={q.quantity} onChange={(e) => setQ({ ...q, quantity: e.target.value })} /></Field>
            <Field label="Unit price ₹"><input type="number" className="input" value={q.unit_price} onChange={(e) => setQ({ ...q, unit_price: e.target.value })} /></Field>
            <Field label="Lead time (days)"><input type="number" className="input" value={q.lead_time_days} onChange={(e) => setQ({ ...q, lead_time_days: e.target.value })} /></Field>
            <div className="sm:col-span-4"><Button onClick={quote}>Send quotation</Button></div></div></>}</div>}</Modal>
    </>
  );
}
