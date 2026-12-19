'use client';
import Link from 'next/link';
import { CheckCircle2, Clock, FileText, IndianRupee, Package } from 'lucide-react';
import { Card, DataTable, ErrorBox, PageHeader, StatCard, Badge } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { useApp } from '@/context/Providers';
import { date, money } from '@/lib/utils';

export default function DealerDashboard() {
  const { user } = useApp();
  const { data: d, loading, error, reload } = useApi('/dashboard/overview');
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  return (
    <>
      <PageHeader title={`Welcome, ${user?.name}`} subtitle="Your orders, RFQs and account at a glance" />
      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard loading={loading} label="Total orders" value={d?.total_orders} icon={Package} />
        <StatCard loading={loading} label="Pending" value={d?.pending_orders} icon={Clock} />
        <StatCard loading={loading} label="Completed" value={d?.completed_orders} icon={CheckCircle2} />
        <StatCard loading={loading} label="Active RFQs" value={d?.active_rfqs} icon={FileText} />
        <StatCard loading={loading} label="Order value (open book)" value={money(d?.outstanding_amount)} icon={IndianRupee} hint="Confirm payment status with accounts" />
      </div>
      <Card><div className="flex items-center justify-between p-4"><h2 className="font-bold">Recent orders</h2><Link href="/dealer/orders" className="text-sm font-semibold text-steel">All orders →</Link></div>
        <DataTable loading={loading} rows={d?.recent_orders} columns={[{ key: 'order_no', label: 'Order' }, { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> },
          { key: 'total', label: 'Total', align: 'right', render: (r) => money(r.total) }, { key: 'created_at', label: 'Date', render: (r) => date(r.created_at) }]} /></Card>
    </>
  );
}
