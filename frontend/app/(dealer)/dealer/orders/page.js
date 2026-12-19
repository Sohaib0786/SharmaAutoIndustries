'use client';
import { useState } from 'react';
import { Badge, Button, Card, DataTable, ErrorBox, Modal, PageHeader } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { api, openDocument } from '@/lib/api';
import { useApp } from '@/context/Providers';
import { date, money } from '@/lib/utils';

export default function DealerOrders() {
  const { data, loading, error, reload } = useApi('/orders');
  const { toast } = useApp();
  const [sel, setSel] = useState(null);
  const view = async (id) => setSel((await api(`/orders/${id}`)).data);
  const reorder = async (id) => { try { const j = await api(`/orders/${id}/reorder`, { method: 'POST' }); toast(`Reordered as ${j.data.order_no}`); reload(); } catch (e) { toast(e.message, 'error'); } };
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  return (
    <>
      <PageHeader title="Orders" />
      <Card><DataTable loading={loading} rows={data} columns={[
        { key: 'order_no', label: 'Order' }, { key: 'po_number', label: 'PO' }, { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> },
        { key: 'total', label: 'Total', align: 'right', render: (r) => money(r.total) }, { key: 'created_at', label: 'Placed', render: (r) => date(r.created_at) },
        { key: 'a', label: '', render: (r) => <div className="flex gap-1"><Button size="sm" variant="outline" onClick={() => view(r.id)}>View</Button><Button size="sm" variant="ghost" onClick={() => reorder(r.id)}>Reorder</Button></div> }]} /></Card>
      <Modal open={!!sel} onClose={() => setSel(null)} title={sel?.order_no} wide>{sel && <div className="space-y-4 text-sm">
        <DataTable rows={sel.items} columns={[{ key: 'sku', label: 'SKU' }, { key: 'name', label: 'Item' }, { key: 'quantity', label: 'Qty' }, { key: 'dispatched_qty', label: 'Dispatched' }, { key: 'line_total', label: 'Amount', align: 'right', render: (r) => money(r.line_total) }]} />
        <p className="text-right">Subtotal {money(sel.subtotal)} · GST {money(sel.gst_amount)} · Shipping {money(sel.shipping_amount)} · <b>Total {money(sel.total)}</b></p>
        {sel.shipments.map((s) => <p key={s.id}>Shipment {s.shipment_no} {s.tracking_ref && `· tracking ${s.tracking_ref}`}</p>)}
        <Button variant="outline" onClick={() => openDocument(`/orders/${sel.id}/invoice`)}>{sel.invoices.length ? 'Open GST invoice' : 'Open proforma invoice'}</Button></div>}</Modal>
    </>
  );
}
