'use client';
import { useState } from 'react';
import { Badge, Button, Card, DataTable, ErrorBox, Field, Modal, PageHeader } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { api } from '@/lib/api';
import { useApp } from '@/context/Providers';
import { date } from '@/lib/utils';

const FAMILY = (cat = '') => (/led|lamp/i.test(cat) ? 'led_lamp' : /horn|buzz/i.test(cat) ? 'horn_buzzer' : 'wire_harness');
export default function QcPage() {
  const { user, toast } = useApp();
  const { data, loading, error, reload } = useApi('/qc');
  const lists = useApi('/qc/checklists');
  const prods = useApi('/products?per_page=48');
  const [f, setF] = useState(null);
  const canInspect = ['ADMIN', 'QC'].includes(user?.role);
  const items = f && lists.data ? lists.data[FAMILY(prods.data?.find((p) => p.id === +f.product_id)?.category_name)] : [];
  const save = async () => {
    const checklist = Object.fromEntries(items.map((i) => [i, Boolean(f.checks?.[i])]));
    try { await api('/qc/inspections', { method: 'POST', body: { product_id: +f.product_id, qty_inspected: +f.inspected, qty_passed: +f.passed, qty_failed: +f.failed, qty_rework: +f.rework, checklist, comments: f.comments } });
      toast('Inspection recorded'); setF(null); reload(); } catch (e) { toast(e.message, 'error'); }
  };
  const approve = async (id) => { try { await api(`/qc/inspections/${id}/approve`, { method: 'POST' }); toast('Approved for dispatch'); reload(); } catch (e) { toast(e.message, 'error'); } };
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  return (
    <>
      <PageHeader title="Quality control" subtitle="Approved quantities become available for dispatch." actions={canInspect && <Button onClick={() => setF({ product_id: '', inspected: 10, passed: 10, failed: 0, rework: 0, checks: {}, comments: '' })}>New inspection</Button>} />
      <Card><DataTable loading={loading} rows={data} columns={[{ key: 'id', label: '#' }, { key: 'sku', label: 'Product' }, { key: 'qty_inspected', label: 'Inspected' }, { key: 'qty_passed', label: 'Passed' }, { key: 'qty_failed', label: 'Failed' }, { key: 'qty_rework', label: 'Rework' },
        { key: 'result', label: 'Result', render: (r) => <Badge status={r.result} /> }, { key: 'inspector', label: 'Inspector' }, { key: 'created_at', label: 'Date', render: (r) => date(r.created_at) },
        { key: 'a', label: '', render: (r) => (r.approved_at ? <Badge status="approved" /> : canInspect && r.qty_passed > 0 && <Button size="sm" onClick={() => approve(r.id)}>Approve</Button>) }]} /></Card>
      <Modal open={!!f} onClose={() => setF(null)} title="New QC inspection" wide>{f && <div className="space-y-3">
        <Field label="Product"><select className="input" value={f.product_id} onChange={(e) => setF({ ...f, product_id: e.target.value })}><option value="">Select…</option>{prods.data?.map((p) => <option key={p.id} value={p.id}>{p.sku} – {p.name}</option>)}</select></Field>
        <div className="grid grid-cols-4 gap-2">{[['inspected', 'Inspected'], ['passed', 'Passed'], ['failed', 'Failed'], ['rework', 'Rework']].map(([k, l]) => <Field key={k} label={l}><input type="number" min="0" className="input" value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} /></Field>)}</div>
        <div><p className="label">Checklist</p>{items?.map((i) => <label key={i} className="mr-4 inline-flex items-center gap-2 py-1 text-sm"><input type="checkbox" checked={f.checks?.[i] ?? false} onChange={(e) => setF({ ...f, checks: { ...f.checks, [i]: e.target.checked } })} />{i}</label>)}</div>
        <Field label="Comments"><textarea className="input" value={f.comments} onChange={(e) => setF({ ...f, comments: e.target.value })} /></Field>
        <Button onClick={save}>Record inspection</Button></div>}</Modal>
    </>
  );
}
