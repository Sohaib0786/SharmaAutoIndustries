'use client';
import { useEffect, useMemo, useState } from 'react';
import { Filter, Search, X } from 'lucide-react';
import { Button, Empty, ErrorBox, Skeleton } from '@/components/ui';
import { ProductCard } from './ProductCard';
import { useApi } from '@/hooks/useApi';

const SELECTS = [['pin_count', 'Pin count', ['2', '6', '9', '10']], ['voltage', 'Voltage', ['12V', '24V']], ['wire_gauge', 'Wire gauge', ['0.75 sq mm', '1.0 sq mm']],
  ['lamp_color', 'Lamp colour', ['Amber', 'Red']], ['terminal_type', 'Terminal type', ['Spade', 'Bullet', 'Female spade']], ['connector_type', 'Connector type', ['Housing + Terminals']]];

export function ProductBrowser({ base = '/products' }) {
  const [f, setF] = useState({ search: '', category: '', availability: '', sort: 'name', page: 1 });
  const [search, setSearch] = useState('');
  const [drawer, setDrawer] = useState(false);
  const cats = useApi('/categories');
  useEffect(() => { const t = setTimeout(() => setF((s) => ({ ...s, search, page: 1 })), 350); return () => clearTimeout(t); }, [search]);
  const qs = useMemo(() => new URLSearchParams(Object.entries(f).filter(([, v]) => v !== '' && v != null)).toString(), [f]);
  const { data, meta, loading, error, reload } = useApi(`/products?per_page=12&${qs}`);
  const set = (k, v) => setF((s) => ({ ...s, [k]: v, page: 1 }));

  const Filters = (
    <div className="space-y-4">
      <div><p className="label">Category</p>
        <div className="space-y-1 text-sm">
          <button onClick={() => set('category', '')} className={`block ${!f.category ? 'font-bold text-accent' : ''}`}>All products</button>
          {cats.data?.map((c) => <button key={c.id} onClick={() => set('category', c.slug)} className={`block text-left ${f.category === c.slug ? 'font-bold text-accent' : 'text-slate-600'}`}>{c.name}</button>)}
        </div></div>
      {SELECTS.map(([k, l, opts]) => (
        <div key={k}><label className="label" htmlFor={k}>{l}</label>
          <select id={k} className="input" value={f[k] || ''} onChange={(e) => set(k, e.target.value)}><option value="">Any</option>{opts.map((o) => <option key={o}>{o}</option>)}</select></div>
      ))}
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.availability === 'in_stock'} onChange={(e) => set('availability', e.target.checked ? 'in_stock' : '')} />In stock only</label>
      <Button variant="ghost" size="sm" onClick={() => { setSearch(''); setF({ search: '', category: '', availability: '', sort: 'name', page: 1 }); }}>Clear filters</Button>
    </div>
  );
  return (
    <div className="grid gap-8 lg:grid-cols-[250px_1fr]">
      <aside className="hidden lg:block">{Filters}</aside>
      <div>
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <div className="relative min-w-[200px] flex-1"><Search className="absolute left-3 top-2.5 h-4 w-4 text-muted" />
            <input className="input pl-9" placeholder="Search name or part number" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search products" /></div>
          <select className="input w-auto" value={f.sort} onChange={(e) => set('sort', e.target.value)} aria-label="Sort"><option value="name">Name</option><option value="sku">Part number</option><option value="newest">Newest</option></select>
          <Button variant="outline" className="lg:hidden" onClick={() => setDrawer(true)}><Filter className="h-4 w-4" />Filters</Button>
        </div>
        {error ? <ErrorBox message={error} onRetry={reload} /> : loading ? (
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-3">{[...Array(6)].map((_, i) => <Skeleton key={i} className="h-80" />)}</div>
        ) : !data?.length ? <Empty title="No products match" hint="Try removing a filter or searching a different part number." /> : (
          <>
            <div className="grid grid-cols-2 gap-4 xl:grid-cols-3">{data.map((p) => <ProductCard key={p.id} p={p} base={base} />)}</div>
            {meta?.last_page > 1 && (
              <div className="mt-8 flex items-center justify-center gap-3 text-sm">
                <Button variant="outline" size="sm" disabled={f.page <= 1} onClick={() => setF((s) => ({ ...s, page: s.page - 1 }))}>Previous</Button>
                <span>Page {meta.page} of {meta.last_page}</span>
                <Button variant="outline" size="sm" disabled={f.page >= meta.last_page} onClick={() => setF((s) => ({ ...s, page: s.page + 1 }))}>Next</Button>
              </div>)}
          </>)}
      </div>
      {drawer && <div className="fixed inset-0 z-50 bg-navy/50 lg:hidden" onClick={() => setDrawer(false)}>
        <div className="h-full w-80 overflow-y-auto bg-white p-6" onClick={(e) => e.stopPropagation()}>
          <button onClick={() => setDrawer(false)} className="mb-4" aria-label="Close filters"><X /></button>{Filters}</div></div>}
    </div>
  );
}
