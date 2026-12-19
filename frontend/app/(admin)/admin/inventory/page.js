'use client';
import { useState } from 'react';
import { AlertTriangle, Boxes, IndianRupee, Layers } from 'lucide-react';
import { Badge, Button, Card, DataTable, ErrorBox, Field, Modal, PageHeader, StatCard } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { api } from '@/lib/api';
import { useApp } from '@/context/Providers';
import { money, num } from '@/lib/utils';

const TYPES = ['GOODS_RECEIVED', 'ADJUSTMENT_IN', 'ADJUSTMENT_OUT', 'SCRAP', 'STOCK_RETURN'];
export default function Inventory() {
  const { user, toast } = useApp();
  const [tab, setTab] = useState('stock');
  const [type, setType] = useState('');
  const inv = useApi(`/inventory${type ? `?type=${type}` : ''}`);
  const ledger = useApi(tab === 'ledger' ? '/inventory/ledger' : null);
  const low = useApi(tab === 'low' ? '/inventory/low-stock' : null);
  const [adj, setAdj] = useState(null);
  const canWrite = ['ADMIN', 'PRODUCTION'].includes(user?.role);
  const save = async () => { try { await api('/inventory/adjustments', { method: 'POST', body: { ...adj, inventory_item_id: +adj.inventory_item_id, quantity: +adj.quantity } }); toast('Stock updated & ledger entry created'); setAdj(null); inv.reload(); ledger.reload(); } catch (e) { toast(e.message, 'error'); } };
  if (inv.error) return <ErrorBox message={inv.error} onRetry={inv.reload} />;
  const s = inv.summary;
  return (
    <>
      <PageHeader title="Inventory" actions={canWrite && <Button onClick={() => setAdj({ inventory_item_id: '', type: 'GOODS_RECEIVED', quantity: 1, notes: '' })}>Record stock movement</Button>} />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard loading={inv.loading} label="Inventory value" value={money(s?.total_value)} icon={IndianRupee} /><StatCard loading={inv.loading} label="SKUs" value={s?.total_skus} icon={Layers} />
        <StatCard loading={inv.loading} label="Low stock" value={s?.low_stock} icon={AlertTriangle} /><StatCard loading={inv.loading} label="Out of stock" value={s?.out_of_stock} icon={Boxes} /></div>
      <div className="mb-4 flex gap-2">{[['stock', 'Stock'], ['ledger', 'Ledger'], ['low', 'Reorder suggestions']].map(([k, l]) => <Button key={k} size="sm" variant={tab === k ? 'secondary' : 'outline'} onClick={() => setTab(k)}>{l}</Button>)}
        {tab === 'stock' && <select className="input ml-auto w-auto" value={type} onChange={(e) => setType(e.target.value)} aria-label="Type"><option value="">All types</option><option value="raw_material">Raw materials</option><option value="finished_good">Finished goods</option><option value="packaging">Packaging</option></select>}</div>
      <Card>
        {tab === 'stock' && <DataTable loading={inv.loading} rows={inv.data} columns={[{ key: 'sku', label: 'SKU' }, { key: 'name', label: 'Item' }, { key: 'item_group', label: 'Group' }, { key: 'on_hand', label: 'On hand', align: 'right', render: (r) => num(r.on_hand, 2) },
          { key: 'reserved', label: 'Reserved', align: 'right', render: (r) => num(r.reserved, 2) }, { key: 'available', label: 'Available', align: 'right', render: (r) => num(r.available, 2) }, { key: 'status', label: 'Level', render: (r) => <Badge status={r.status} /> }, { key: 'value', label: 'Value', align: 'right', render: (r) => money(r.value) }]} />}
        {tab === 'ledger' && <DataTable loading={ledger.loading} rows={ledger.data} columns={[{ key: 'txn_id', label: 'Txn' }, { key: 'created_at', label: 'Time', render: (r) => new Date(r.created_at).toLocaleString() }, { key: 'sku', label: 'SKU' }, { key: 'type', label: 'Type' },
          { key: 'qty_in', label: 'In', align: 'right', render: (r) => (+r.qty_in ? num(r.qty_in, 2) : '') }, { key: 'qty_out', label: 'Out', align: 'right', render: (r) => (+r.qty_out ? num(r.qty_out, 2) : '') }, { key: 'balance_after', label: 'Balance', align: 'right', render: (r) => num(r.balance_after, 2) },
          { key: 'reference_no', label: 'Ref' }, { key: 'performed_by_name', label: 'By' }, { key: 'notes', label: 'Notes' }]} />}
        {tab === 'low' && <DataTable loading={low.loading} rows={low.data} columns={[{ key: 'sku', label: 'SKU' }, { key: 'name', label: 'Item' }, { key: 'available', label: 'Available' }, { key: 'reorder_level', label: 'Reorder level' }, { key: 'suggested_reorder_qty', label: 'Suggested order qty' }]} />}
      </Card>
      <Modal open={!!adj} onClose={() => setAdj(null)} title="Record stock movement">{adj && <div className="space-y-3">
        <Field label="Item"><select className="input" value={adj.inventory_item_id} onChange={(e) => setAdj({ ...adj, inventory_item_id: e.target.value })}><option value="">Select…</option>{inv.data?.map((i) => <option key={i.id} value={i.id}>{i.sku} – {i.name}</option>)}</select></Field>
        <Field label="Movement"><select className="input" value={adj.type} onChange={(e) => setAdj({ ...adj, type: e.target.value })}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select></Field>
        <Field label="Quantity"><input type="number" step="any" min="0" className="input" value={adj.quantity} onChange={(e) => setAdj({ ...adj, quantity: e.target.value })} /></Field>
        <Field label="Reason / notes (required)"><textarea className="input" value={adj.notes} onChange={(e) => setAdj({ ...adj, notes: e.target.value })} /></Field>
        <Button onClick={save}>Save movement</Button></div>}</Modal>
    </>
  );
}
