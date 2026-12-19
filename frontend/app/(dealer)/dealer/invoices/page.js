'use client';
import { Button, Card, DataTable, Empty, ErrorBox, PageHeader } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { openDocument } from '@/lib/api';
import { date, money } from '@/lib/utils';

export default function Invoices() {
  const { data, loading, error, reload } = useApi('/orders');
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  return (
    <>
      <PageHeader title="Invoices" subtitle="Proforma and GST invoices per order. Use your browser's Print → Save as PDF." />
      <Card><DataTable loading={loading} rows={data} empty={<Empty title="No invoices yet" />} columns={[
        { key: 'order_no', label: 'Order' }, { key: 'created_at', label: 'Date', render: (r) => date(r.created_at) },
        { key: 'total', label: 'Order value', align: 'right', render: (r) => money(r.total) },
        { key: 'a', label: '', render: (r) => <Button size="sm" variant="outline" onClick={() => openDocument(`/orders/${r.id}/invoice`)}>Open</Button> }]} /></Card>
    </>
  );
}
