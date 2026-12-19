'use client';
import { useState } from 'react';
import { PageHeader } from '@/components/ui';
import { AnalyticsCharts } from '@/components/admin/Charts';
import { useApi } from '@/hooks/useApi';

const iso = (d) => d.toISOString().slice(0, 10);
export default function Reports() {
  const [from, setFrom] = useState(iso(new Date(Date.now() - 180 * 864e5)));
  const [to, setTo] = useState(iso(new Date()));
  const a = useApi(`/dashboard/analytics?from=${from}&to=${to}`);
  return (
    <>
      <PageHeader title="Reports" actions={<div className="flex items-end gap-2">
        <div><label className="label" htmlFor="f">From</label><input id="f" type="date" className="input" value={from} onChange={(e) => setFrom(e.target.value)} /></div>
        <div><label className="label" htmlFor="t">To</label><input id="t" type="date" className="input" value={to} onChange={(e) => setTo(e.target.value)} /></div></div>} />
      <AnalyticsCharts a={a.data} loading={a.loading} />
    </>
  );
}
