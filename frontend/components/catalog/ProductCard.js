'use client';
import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button, Badge } from '@/components/ui';
import { useApp } from '@/context/Providers';
import { label, money } from '@/lib/utils';

export function ProductCard({ p, base = '/products' }) {
  const { user, addToCart } = useApp();
  const [qty, setQty] = useState(p.moq);
  const specs = Object.entries(p.specs || {}).slice(0, 3);
  return (
    <motion.div whileHover={{ y: -3 }} className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card">
      <Link href={`${base}/${p.id}`} className="block aspect-[4/3] overflow-hidden bg-slate-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.image_url} alt={p.name} className="h-full w-full object-cover transition duration-300 hover:scale-105" loading="lazy" />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between text-xs"><span className="font-mono font-semibold text-steel">{p.sku}</span><span className="text-muted">{p.category_name}</span></div>
        <Link href={`${base}/${p.id}`} className="font-bold leading-snug text-navy hover:text-steel">{p.name}</Link>
        <div className="flex flex-wrap gap-1.5">{specs.map(([k, v]) => <span key={k} className="rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600">{label(k)}: {v}</span>)}</div>
        <div className="mt-auto flex items-center justify-between pt-2 text-sm">
          <span className="text-muted">MOQ {p.moq}</span>
          <Badge status={p.availability === 'in_stock' ? 'ok' : p.availability === 'made_to_order' ? 'in_progress' : 'out_of_stock'}>
            {p.availability === 'in_stock' ? 'In stock' : p.availability === 'made_to_order' ? 'Made to order' : 'Out of stock'}</Badge>
        </div>
        <p className="text-lg font-extrabold text-navy">{p.price_visible ? money(p.base_price) : <Link href="/login" className="text-sm font-semibold text-steel underline">Login for dealer pricing</Link>}</p>
        {user?.role === 'DEALER' ? (
          <div className="flex gap-2">
            <input type="number" min={p.moq} value={qty} onChange={(e) => setQty(+e.target.value)} className="input w-24" aria-label={`Quantity for ${p.sku}`} />
            <Button size="sm" className="flex-1" onClick={() => addToCart(p, Math.max(qty, p.moq))}>Add to cart</Button>
          </div>
        ) : <Link href={`${base}/${p.id}`}><Button variant="outline" size="sm" className="w-full">View details</Button></Link>}
      </div>
    </motion.div>
  );
}
