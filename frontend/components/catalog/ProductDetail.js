'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Download, FileText } from 'lucide-react';
import { Badge, Button, Card, ErrorBox, Skeleton } from '@/components/ui';
import { ProductCard } from './ProductCard';
import { useApi } from '@/hooks/useApi';
import { useApp } from '@/context/Providers';
import { label, money } from '@/lib/utils';

export function ProductDetail({ id, base }) {
  const { data: p, loading, error } = useApi(`/products/${id}`);
  const { user, addToCart } = useApp();
  const [qty, setQty] = useState(null);
  const [img, setImg] = useState(null);
  if (loading) return <Skeleton className="h-96 w-full" />;
  if (error) return <ErrorBox message={error} />;
  const gallery = [p.image_url, ...(p.gallery || [])];
  const q = qty ?? p.moq;
  return (
    <div className="space-y-10">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img || p.image_url} alt={p.name} className="aspect-[4/3] w-full rounded-xl border object-cover" />
          <div className="mt-3 flex gap-2">{gallery.map((g) => (/* eslint-disable-next-line @next/next/no-img-element */
            <img key={g} src={g} alt="" onClick={() => setImg(g)} className="h-16 w-20 cursor-pointer rounded border object-cover" />))}</div>
        </div>
        <div className="space-y-4">
          <p className="font-mono text-sm font-semibold text-steel">{p.sku} · {p.category_name}</p>
          <h1 className="text-3xl font-extrabold text-navy">{p.name}</h1>
          <p className="text-slate-600">{p.description}</p>
          <Badge status={p.availability === 'in_stock' ? 'ok' : 'in_progress'}>{label(p.availability)}</Badge>
          {p.price_visible ? (
            <Card className="p-4">
              <p className="text-2xl font-extrabold text-navy">{money(p.base_price)} <span className="text-sm font-normal text-muted">/ unit · GST {p.gst_rate}% extra · MOQ {p.moq}</span></p>
              {p.tiers?.length > 0 && <table className="mt-3 w-full text-sm"><thead><tr className="text-left text-xs uppercase text-muted"><th>Quantity</th><th>Price / unit</th></tr></thead>
                <tbody>{p.tiers.map((t) => <tr key={t.id}><td>{t.min_qty}+</td><td className="font-semibold">{money(t.price)}</td></tr>)}</tbody></table>}
            </Card>
          ) : <Card className="p-4 text-sm">MOQ {p.moq} · <Link href="/login" className="font-semibold text-steel underline">Login as a dealer</Link> to see wholesale pricing.</Card>}
          <div className="flex flex-wrap gap-3">
            {user?.role === 'DEALER' && <><input type="number" min={p.moq} value={q} onChange={(e) => setQty(+e.target.value)} className="input w-28" aria-label="Quantity" />
              <Button onClick={() => addToCart(p, Math.max(q, p.moq))}>Add to cart</Button></>}
            <Link href="/dealer/rfqs/new"><Button variant="outline">Request a custom variant</Button></Link>
            {p.datasheet_url ? <a href={p.datasheet_url}><Button variant="ghost"><Download className="h-4 w-4" />Datasheet</Button></a> : <span className="flex items-center gap-1 text-xs text-muted"><FileText className="h-4 w-4" />Datasheet on request</span>}
          </div>
        </div>
      </div>
      <Card className="p-6">
        <h2 className="mb-3 text-lg font-bold">Technical specifications</h2>
        <dl className="grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">{Object.entries(p.specs || {}).map(([k, v]) => <div key={k} className="flex justify-between border-b py-1.5"><dt className="text-muted">{label(k)}</dt><dd className="font-semibold">{String(v)}</dd></div>)}</dl>
        <p className="mt-3 text-xs text-muted">Sample specification values – confirm exact electrical and pinout details with the sales team before ordering.</p>
      </Card>
      {p.related?.length > 0 && <div><h2 className="mb-4 text-lg font-bold">Related products</h2><div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{p.related.map((r) => <ProductCard key={r.id} p={r} base={base} />)}</div></div>}
    </div>
  );
}
