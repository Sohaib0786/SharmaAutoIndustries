'use client';
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from 'recharts';
import { Card, Skeleton, Empty } from '@/components/ui';
import { label } from '@/lib/utils';

const COLORS = ['#245B82', '#F28C28', '#10243A', '#16A34A', '#D97706', '#64748B', '#DC2626', '#38BDF8'];

function Box({ title, loading, empty, children }) {
  return <Card className="p-5"><h3 className="mb-3 font-bold text-navy">{title}</h3><div className="h-64">{loading ? <Skeleton className="h-full w-full" /> : empty ? <Empty title="No data in this range" /> : children}</div></Card>;
}

export function AnalyticsCharts({ a, loading }) {
  const sales = a?.monthly_sales?.map((r) => ({ ...r, revenue: +r.revenue }));
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Box title="Monthly sales (₹)" loading={loading} empty={!sales?.length}>
        <ResponsiveContainer><BarChart data={sales}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="month" /><YAxis /><Tooltip /><Bar dataKey="revenue" fill="#245B82" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></Box>
      <Box title="Category performance (₹)" loading={loading} empty={!a?.category_performance?.length}>
        <ResponsiveContainer><BarChart data={a?.category_performance?.map((r) => ({ ...r, revenue: +r.revenue }))} layout="vertical"><CartesianGrid strokeDasharray="3 3" horizontal={false} /><XAxis type="number" /><YAxis type="category" dataKey="category" width={130} tick={{ fontSize: 11 }} /><Tooltip /><Bar dataKey="revenue" fill="#F28C28" radius={[0, 4, 4, 0]} /></BarChart></ResponsiveContainer></Box>
      <Box title="Production trend (units)" loading={loading} empty={!a?.production_trend?.length}>
        <ResponsiveContainer><LineChart data={a?.production_trend?.map((r) => ({ ...r, accepted: +r.accepted, rejected: +r.rejected }))}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="day" /><YAxis /><Tooltip /><Legend /><Line dataKey="accepted" stroke="#16A34A" /><Line dataKey="rejected" stroke="#DC2626" /></LineChart></ResponsiveContainer></Box>
      <Box title="Inventory consumption (qty)" loading={loading} empty={!a?.inventory_consumption?.length}>
        <ResponsiveContainer><BarChart data={a?.inventory_consumption?.map((r) => ({ ...r, qty: +r.qty }))}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="month" /><YAxis /><Tooltip /><Bar dataKey="qty" fill="#10243A" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></Box>
      <Box title="Order status distribution" loading={loading} empty={!a?.order_status?.length}>
        <ResponsiveContainer><PieChart><Pie data={a?.order_status?.map((r) => ({ name: label(r.status), value: +r.count }))} dataKey="value" nameKey="name" outerRadius={90} label>
          {a?.order_status?.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}</Pie><Tooltip /><Legend /></PieChart></ResponsiveContainer></Box>
      <Card className="flex flex-col items-center justify-center p-5"><h3 className="mb-2 font-bold text-navy">RFQ conversion rate</h3>
        {loading ? <Skeleton className="h-16 w-32" /> : <><p className="text-5xl font-extrabold text-accent">{a?.rfq_conversion?.rate_pct ?? 0}%</p><p className="text-sm text-muted">{a?.rfq_conversion?.converted ?? 0} of {a?.rfq_conversion?.total ?? 0} RFQs approved/converted</p></>}</Card>
    </div>
  );
}
