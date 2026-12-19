'use client';
import { Badge, Card, DataTable, ErrorBox, PageHeader } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { money } from '@/lib/utils';

export default function Dealers() {
  const { data, loading, error, reload } = useApi('/dealers');
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  return (<><PageHeader title="Dealers" /><Card><DataTable loading={loading} rows={data} columns={[
    { key: 'code', label: 'Code' }, { key: 'company_name', label: 'Company' }, { key: 'contact_person', label: 'Contact' }, { key: 'gstin', label: 'GSTIN' },
    { key: 'credit_limit', label: 'Credit limit', align: 'right', render: (r) => money(r.credit_limit) }, { key: 'status', label: 'Status', render: (r) => <Badge status={r.status} /> }]} /></Card></>);
}
