'use client';
import { useState } from 'react';
import { Badge, Button, Card, DataTable, ErrorBox, Modal, PageHeader } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { api } from '@/lib/api';
import { useApp } from '@/context/Providers';
import { date, money } from '@/lib/utils';

export default function AdminOrders() {
  const { user, toast } = useApp();
  const { data, loading, error, reload } = useApi('/orders');
  const [sel, setSel] = useState(null);
  const [qty, setQty] = useState({});
  const [track, setTrack] = useState('');
  const open = async (id) => { setSel((await api(`/orders/${id}`)).data); setQty({}); };
  const act = async (fn, ok) => { try { await fn(); toast(ok); setSel(null); reload(); } catch (e) { toast(e.message, 'error'); } };
  const dispatch = () => {
    const items = Object.entries(qty).filter(([, v]) => +v > 0).map(([id, v]) => ({ order_item_id: +id, quantity: +v }));
    if (!items.length) return toast('Enter a quantity to dispatch', 'error');
    act(() => api(`/orders/${sel.id}/dispatch`, { method: 'POST', body: { items, tracking_ref: track || null } }), 'Shipment recorded & GST invoice created');
  };
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  const canShip = ['ADMIN', 'PRODUCTION'].includes(user?.role);
  return (
    <>
      <PageHeader title="Orders & dispatch" subtitle="Only QC-approved quantities can be dispatched." />
      <Card><DataTable loading={loading} rows={data} columns={[{ key: 'order_no', label: 'Order' }, { key: 'billing_name', label: 'Customer' }, { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> },
        { key: 'total', label: 'Total', align: 'right', render: (r) => money(r.total) }, { key: 'created_at', label: 'Placed', render: (r) => date(r.created_at) },
        { key: 'a', label: '', render: (r) => <Button size="sm" variant="outline" onClick={() => open(r.id)}>Open</Button> }]} /></Card>
      <Modal open={!!sel} onClose={() => setSel(null)} title={sel?.order_no} wide>{sel && <div className="space-y-4 text-sm">
        <DataTable rows={sel.items} columns={[{ key: 'sku', label: 'SKU' }, { key: 'quantity', label: 'Ordered' }, { key: 'dispatched_qty', label: 'Dispatched' },
          ...(canShip ? [{ key: 'd', label: 'Dispatch now', render: (r) => <input type="number" min="0" max={r.quantity - r.dispatched_qty} className="input w-24" value={qty[r.id] || ''} onChange={(e) => setQty({ ...qty, [r.id]: e.target.value })} /> }] : [])]} />
        <div className="flex flex-wrap items-center gap-2">
          {user?.role === 'ADMIN' && sel.status === 'pending_approval' && <Button onClick={() => act(() => api(`/orders/${sel.id}/approve`, { method: 'POST' }), 'Order approved')}>Approve order</Button>}
          {user?.role === 'ADMIN' && ['confirmed'].includes(sel.status) && <Button variant="outline" onClick={() => act(() => api(`/orders/${sel.id}/status`, { method: 'POST', body: { status: 'in_production' } }), 'Marked in production')}>Mark in production</Button>}
          {canShip && !['pending_approval', 'dispatched', 'delivered', 'cancelled'].includes(sel.status) && <><input className="input w-48" placeholder="Tracking reference" value={track} onChange={(e) => setTrack(e.target.value)} /><Button variant="secondary" onClick={dispatch}>Record dispatch</Button></>}
          {user?.role === 'ADMIN' && sel.status === 'dispatched' && <Button variant="outline" onClick={() => act(() => api(`/orders/${sel.id}/status`, { method: 'POST', body: { status: 'delivered' } }), 'Marked delivered')}>Mark delivered</Button>}
          {user?.role === 'ADMIN' && !['dispatched', 'delivered', 'cancelled'].includes(sel.status) && <Button variant="danger" onClick={() => act(() => api(`/orders/${sel.id}/status`, { method: 'POST', body: { status: 'cancelled' } }), 'Order cancelled')}>Cancel order</Button>}
        </div></div>}</Modal>
    </>
  );
}
