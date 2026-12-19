'use client';
import { useState } from 'react';
import { Badge, Button, Card, DataTable, ErrorBox, Field, Modal, PageHeader } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { api } from '@/lib/api';
import { useApp } from '@/context/Providers';
import { date } from '@/lib/utils';

export default function Production() {
  const { user, toast } = useApp();
  const { data, loading, error, reload } = useApi('/batches');
  const boms = useApi('/bom?status=approved');
  const [start, setStart] = useState(null);
  const [done, setDone] = useState(null);
  const canWrite = ['ADMIN', 'PRODUCTION'].includes(user?.role);
  const run = async (fn, ok, close) => { try { await fn(); toast(ok); close(null); reload(); } catch (e) { toast(e.message, 'error'); } };
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  return (
    <>
      <PageHeader title="Production batches" subtitle="Completing a batch consumes BOM materials, records wastage and adds finished goods – all in one transaction." actions={canWrite && <Button onClick={() => setStart({ product_id: '', target_qty: 100, shift: 'A', operator: '', workstation: '' })}>Start batch</Button>} />
      <Card><DataTable loading={loading} rows={data} columns={[{ key: 'batch_no', label: 'Batch' }, { key: 'sku', label: 'Product' }, { key: 'target_qty', label: 'Target' }, { key: 'produced_qty', label: 'Produced' },
        { key: 'accepted_qty', label: 'Accepted' }, { key: 'rejected_qty', label: 'Rejected' }, { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> }, { key: 'started_at', label: 'Started', render: (r) => date(r.started_at) },
        { key: 'a', label: '', render: (r) => canWrite && r.status === 'in_progress' && <Button size="sm" onClick={() => setDone({ ...r, produced_qty: r.target_qty, accepted_qty: r.target_qty, rejected_qty: 0, scrap_qty: 0 })}>Complete</Button> }]} /></Card>
      <Modal open={!!start} onClose={() => setStart(null)} title="Start production batch">{start && <div className="space-y-3">
        <Field label="Finished product (with approved BOM)"><select className="input" value={start.product_id} onChange={(e) => setStart({ ...start, product_id: e.target.value })}><option value="">Select…</option>{boms.data?.map((b) => <option key={b.id} value={b.product_id}>{b.product_sku} (BOM v{b.version})</option>)}</select></Field>
        <Field label="Target quantity"><input type="number" className="input" value={start.target_qty} onChange={(e) => setStart({ ...start, target_qty: e.target.value })} /></Field>
        <Field label="Shift"><input className="input" value={start.shift} onChange={(e) => setStart({ ...start, shift: e.target.value })} /></Field>
        <Field label="Operator"><input className="input" value={start.operator} onChange={(e) => setStart({ ...start, operator: e.target.value })} /></Field>
        <Field label="Workstation"><input className="input" value={start.workstation} onChange={(e) => setStart({ ...start, workstation: e.target.value })} /></Field>
        <Button onClick={() => run(() => api('/batches', { method: 'POST', body: { ...start, product_id: +start.product_id, target_qty: +start.target_qty } }), 'Batch started', setStart)}>Start</Button></div>}</Modal>
      <Modal open={!!done} onClose={() => setDone(null)} title={`Complete ${done?.batch_no}`}>{done && <div className="space-y-3">
        {['produced_qty', 'accepted_qty', 'rejected_qty', 'scrap_qty'].map((k) => <Field key={k} label={k.replace('_', ' ')}><input type="number" min="0" className="input" value={done[k]} onChange={(e) => setDone({ ...done, [k]: e.target.value })} /></Field>)}
        <p className="text-xs text-muted">Raw materials are deducted using the BOM version frozen at batch start. Completing twice is safe – the second call is ignored.</p>
        <Button onClick={() => run(() => api(`/batches/${done.id}/complete`, { method: 'POST', body: { produced_qty: +done.produced_qty, accepted_qty: +done.accepted_qty, rejected_qty: +done.rejected_qty, scrap_qty: +done.scrap_qty } }), 'Batch completed – stock updated', setDone)}>Confirm completion</Button></div>}</Modal>
    </>
  );
}
