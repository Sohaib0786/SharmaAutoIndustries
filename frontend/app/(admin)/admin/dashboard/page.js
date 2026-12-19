'use client';
import { AlertTriangle, Boxes, Factory, FileText, IndianRupee, Package, Store, Users } from 'lucide-react';
import { ErrorBox, PageHeader, StatCard } from '@/components/ui';
import { AnalyticsCharts } from '@/components/admin/Charts';
import { useApi } from '@/hooks/useApi';
import { useApp } from '@/context/Providers';
import { money } from '@/lib/utils';

export default function AdminDashboard() {
  const { user } = useApp();
  const o = useApi('/dashboard/overview');
  const canChart = ['ADMIN', 'VIEWER'].includes(user?.role);
  const a = useApi(canChart ? '/dashboard/analytics' : null);
  if (o.error) return <ErrorBox message={o.error} onRetry={o.reload} />;
  const d = o.data;
  return (
    <>
      <PageHeader title="Operations overview" subtitle="Live figures from the database" />
      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard loading={o.loading} label="Total SKUs" value={d?.total_skus} icon={Store} />
        <StatCard loading={o.loading} label="Active dealers" value={d?.active_dealers} icon={Users} />
        <StatCard loading={o.loading} label="Pending RFQs" value={d?.pending_rfqs} icon={FileText} />
        <StatCard loading={o.loading} label="Open orders" value={d?.open_orders} icon={Package} />
        <StatCard loading={o.loading} label="Batches in progress" value={d?.batches_in_progress} icon={Factory} />
        <StatCard loading={o.loading} label="Low-stock components" value={d?.low_stock_components} icon={AlertTriangle} />
        <StatCard loading={o.loading} label="Today's production" value={d?.todays_production} icon={Boxes} hint="Accepted units" />
        <StatCard loading={o.loading} label="Monthly order revenue" value={money(d?.monthly_revenue)} icon={IndianRupee} />
      </div>
      {canChart && <AnalyticsCharts a={a.data} loading={a.loading} />}
    </>
  );
}
