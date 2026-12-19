'use client';
import { useState } from 'react';
import { Badge, Button, Card, DataTable, ErrorBox, Field, Modal, PageHeader } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { api } from '@/lib/api';
import { useApp } from '@/context/Providers';
import { date, money } from '@/lib/utils';

export default function BomPage() {
  const { user, toast } = useApp();
  const { data, loading, error, reload } = useApi('/bom');
  const products = useApi('/products?per_page=48');
  const inv = useApi('/inventory?type=raw_material');
  const pk = useApi('/inventory?type=packaging');
  const [view, setView] = useState(null);
  const [form, setForm] = useState(null);
  const canEdit = ['ADMIN', 'PRODUCTION'].includes(user?.role);
  const comps = [...(inv.data || []), ...(pk.data || [])];
  const save = async () => {
    try { await api('/bom', { method: 'POST', body: { product_id: +form.product_id, items: form.items.filter((i) => i.component_item_id).map((i) => ({ component_item_id: +i.component_item_id, quantity: +i.quantity, uom: i.uom, wastage_pct: +i.wastage_pct })) } });
      toast('New BOM version approved'); setForm(null); reload(); } catch (e) { toast(e.message, 'error'); }
  };
  const duplicate = (b) => setForm({ product_id: b.product_id, items: b.items.map((i) => ({ component_item_id: i.component_item_id, quantity: i.quantity, uom: i.uom, wastage_pct: i.wastage_pct })) });
  const upd = (idx, k, v) => setForm({ ...form, items: form.items.map((it, i) => (i === idx ? { ...it, [k]: v } : it)) });
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  return (
    <>
      <PageHeader title="Bill of materials" subtitle="Saving a BOM creates a new approved revision and supersedes the previous one." actions={canEdit && <Button onClick={() => setForm({ product_id: '', items: [{ component_item_id: '', quantity: 1, uom: 'pcs', wastage_pct: 0 }] })}>New BOM</Button>} />
      <Card><DataTable loading={loading} rows={data} columns={[{ key: 'product_sku', label: 'Product' }, { key: 'product_name', label: 'Name' }, { key: 'version', label: 'Rev', render: (r) => `v${r.version}` },
        { key: 'status', label: 'Status', render: (r) => <Badge status={r.status === 'approved' ? 'ok' : 'in_progress'}>{r.status}</Badge> }, { key: 'estimated_cost', label: 'Est. cost / unit', align: 'right', render: (r) => money(r.estimated_cost) }, { key: 'effective_date', label: 'Effective', render: (r) => date(r.effective_date) },
        { key: 'a', label: '', render: (r) => <div className="flex gap-1"><Button size="sm" variant="outline" onClick={() => setView(r)}>View</Button>{canEdit && r.status === 'approved' && <Button size="sm" variant="ghost" onClick={() => duplicate(r)}>Revise / copy</Button>}</div> }]} /></Card>
      <Modal open={!!view} onClose={() => setView(null)} title={`${view?.product_sku} – BOM v${view?.version}`} wide>{view && <DataTable rows={view.items} columns={[{ key: 'sku', label: 'Component' }, { key: 'name', label: 'Name' }, { key: 'quantity', label: 'Qty / unit' }, { key: 'wastage_pct', label: 'Wastage %' },
        { key: 'available', label: 'Available' }, { key: 'line_cost', label: 'Cost', align: 'right', render: (r) => money(r.line_cost) }]} />}</Modal>
      <Modal open={!!form} onClose={() => setForm(null)} title="Create BOM revision" wide>{form && <div className="space-y-3">
        <Field label="Finished product"><select className="input" value={form.product_id} onChange={(e) => setForm({ ...form, product_id: e.target.value })}><option value="">Select…</option>{products.data?.map((p) => <option key={p.id} value={p.id}>{p.sku} – {p.name}</option>)}</select></Field>
        {form.items.map((it, i) => <div key={i} className="grid grid-cols-12 gap-2">
          <select className="input col-span-6" value={it.component_item_id} onChange={(e) => upd(i, 'component_item_id', e.target.value)}><option value="">Component…</option>{comps.map((c) => <option key={c.id} value={c.id}>{c.sku} – {c.name}</option>)}</select>
          <input type="number" step="any" className="input col-span-2" value={it.quantity} onChange={(e) => upd(i, 'quantity', e.target.value)} aria-label="Quantity per unit" />
          <input className="input col-span-2" value={it.uom} onChange={(e) => upd(i, 'uom', e.target.value)} aria-label="Unit" />
          <input type="number" step="any" className="input col-span-2" value={it.wastage_pct} onChange={(e) => upd(i, 'wastage_pct', e.target.value)} aria-label="Wastage %" /></div>)}
        <Button variant="ghost" size="sm" onClick={() => setForm({ ...form, items: [...form.items, { component_item_id: '', quantity: 1, uom: 'pcs', wastage_pct: 0 }] })}>+ Add component</Button>
        <div className="text-right"><Button onClick={save}>Approve & save revision</Button></div></div>}</Modal>
    </>
  );
}
