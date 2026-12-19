'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Badge, Button, Card, DataTable, Empty, ErrorBox, Modal, PageHeader } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { api } from '@/lib/api';
import { useApp } from '@/context/Providers';
import { date, label, money } from '@/lib/utils';

export default function DealerRfqs() {
  const { data, loading, error, reload } = useApi('/rfqs');
  const { toast } = useApp();
  const [sel, setSel] = useState(null);
  const respond = async (status) => { try { await api(`/rfqs/${sel.id}`, { method: 'PUT', body: { status } }); toast('Response sent'); setSel(null); reload(); } catch (e) { toast(e.message, 'error'); } };
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  return (
    <>
      <PageHeader title="My RFQs" actions={<Link href="/dealer/rfqs/new"><Button>New RFQ</Button></Link>} />
      <Card><DataTable loading={loading} rows={data} empty={<Empty title="No RFQs yet" hint="Request a custom wire harness quotation to get started." />} columns={[
        { key: 'rfq_no', label: 'RFQ' }, { key: 'project_name', label: 'Project' }, { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> },
        { key: 'quoted_amount', label: 'Quote', align: 'right', render: (r) => (r.quoted_amount ? money(r.quoted_amount) : '—') }, { key: 'created_at', label: 'Submitted', render: (r) => date(r.created_at) },
        { key: 'a', label: '', render: (r) => <Button size="sm" variant="outline" onClick={() => setSel(r)}>Open</Button> }]} /></Card>
      <Modal open={!!sel} onClose={() => setSel(null)} title={sel?.rfq_no} wide>{sel && <div className="space-y-3 text-sm">
        <p><Badge status={sel.status} /> {sel.lead_time_days && <span className="ml-2">Lead time {sel.lead_time_days} days</span>}</p>
        <dl className="grid gap-x-6 sm:grid-cols-2">{Object.entries(sel.configuration).map(([k, v]) => <div key={k} className="flex justify-between border-b py-1"><dt className="text-muted">{label(k)}</dt><dd className="font-semibold">{String(v)}</dd></div>)}</dl>
        {sel.quoted_amount && <p className="text-lg font-bold">Quotation: {money(sel.quoted_amount)} (incl. GST)</p>}
        {['quotation_sent', 'negotiation'].includes(sel.status) && <div className="flex gap-2"><Button onClick={() => respond('approved')}>Approve quotation</Button><Button variant="outline" onClick={() => respond('negotiation')}>Negotiate</Button><Button variant="danger" onClick={() => respond('rejected')}>Reject</Button></div>}
      </div>}</Modal>
    </>
  );
}
