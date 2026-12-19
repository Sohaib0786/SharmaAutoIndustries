'use client';
import { Card, DataTable, ErrorBox, PageHeader } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { date } from '@/lib/utils';

export default function Audit() {
  const { data, loading, error, reload } = useApi('/audit-logs');
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  return (<><PageHeader title="Audit logs" /><Card><DataTable loading={loading} rows={data} columns={[
    { key: 'created_at', label: 'When', render: (r) => `${date(r.created_at)} ${new Date(r.created_at).toLocaleTimeString()}` }, { key: 'user_name', label: 'User' },
    { key: 'action', label: 'Action' }, { key: 'entity', label: 'Entity', render: (r) => `${r.entity ?? ''} ${r.entity_id ?? ''}` }, { key: 'ip', label: 'IP' }]} /></Card></>);
}
