'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Filter,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { Button, Empty, ErrorBox, Skeleton } from '@/components/ui';
import { ProductCard } from './ProductCard';
import { useApi } from '@/hooks/useApi';

const SELECTS = [
  ['pin_count', 'Pin count', ['2', '6', '9', '10']],
  ['voltage', 'Voltage', ['12V', '24V']],
  ['wire_gauge', 'Wire gauge', ['0.75 sq mm', '1.0 sq mm']],
  ['lamp_color', 'Lamp colour', ['Amber', 'Red']],
  ['terminal_type', 'Terminal type', ['Spade', 'Bullet', 'Female spade']],
  ['connector_type', 'Connector type', ['Housing + Terminals']],
];

const SELECT_LABELS = Object.fromEntries(SELECTS.map(([k, l]) => [k, l]));

const INITIAL_FILTERS = {
  search: '',
  category: '',
  availability: '',
  sort: 'name',
  page: 1,
};

export function ProductBrowser({ base = '/products' }) {
  const [f, setF] = useState(INITIAL_FILTERS);
  const [search, setSearch] = useState('');
  const [drawer, setDrawer] = useState(false);

  const cats = useApi('/categories');

  useEffect(() => {
    const t = setTimeout(
      () => setF((s) => ({ ...s, search, page: 1 })),
      350
    );
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    if (!drawer) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setDrawer(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [drawer]);

  const qs = useMemo(
    () =>
      new URLSearchParams(
        Object.entries(f).filter(([, v]) => v !== '' && v != null)
      ).toString(),
    [f]
  );

  const { data, meta, loading, error, reload } = useApi(
    `/products?per_page=12&${qs}`
  );

  const set = (k, v) => setF((s) => ({ ...s, [k]: v, page: 1 }));

  const clearAll = () => {
    setSearch('');
    setF(INITIAL_FILTERS);
  };

  const activeFilters = useMemo(() => {
    const list = [];
    if (f.category) {
      const match = cats.data?.find((c) => c.slug === f.category);
      list.push({
        key: 'category',
        label: match ? match.name : f.category,
      });
    }
    if (f.availability === 'in_stock') {
      list.push({ key: 'availability', label: 'In stock only' });
    }
    SELECTS.forEach(([k]) => {
      if (f[k]) {
        list.push({ key: k, label: `${SELECT_LABELS[k]}: ${f[k]}` });
      }
    });
    return list;
  }, [f, cats.data]);

  const activeCount = activeFilters.length;

  const Filters = (
    <div className="space-y-6">
      {/* Category List */}
      <div>
        <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
          Category
        </p>
        <div className="space-y-1 text-sm">
          <button
            type="button"
            onClick={() => set('category', '')}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left font-semibold transition ${
              !f.category
                ? 'bg-[#10243A] text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-[#10243A]'
            }`}
          >
            <span>All products</span>
            {!f.category && (
              <span className="h-1.5 w-1.5 rounded-full bg-[#F28C28]" />
            )}
          </button>

          {cats.data?.map((c) => {
            const active = f.category === c.slug;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => set('category', c.slug)}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition ${
                  active
                    ? 'bg-[#10243A] font-semibold text-white shadow-xs'
                    : 'font-medium text-slate-600 hover:bg-slate-100 hover:text-[#10243A]'
                }`}
              >
                <span className="truncate">{c.name}</span>
                {active && (
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F28C28]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-slate-200/80" />

      {/* Technical Spec Selects */}
      <div className="space-y-3.5">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
          Specifications
        </p>
        {SELECTS.map(([k, l, opts]) => (
          <div key={k}>
            <label
              className="mb-1.5 block text-xs font-semibold text-[#10243A]"
              htmlFor={k}
            >
              {l}
            </label>
            <select
              id={k}
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-sm text-[#172B3A] outline-none transition focus:border-[#245B82] focus:bg-white focus:ring-2 focus:ring-[#245B82]/15"
              value={f[k] || ''}
              onChange={(e) => set(k, e.target.value)}
            >
              <option value="">Any</option>
              {opts.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <div className="h-px bg-slate-200/80" />

      {/* Availability Toggle */}
      <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200/90 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-semibold text-[#10243A] transition hover:border-[#245B82]/40">
        <span>In stock only</span>
        <input
          type="checkbox"
          className="h-4 w-4 rounded border-slate-300 text-[#F28C28] accent-[#F28C28]"
          checked={f.availability === 'in_stock'}
          onChange={(e) =>
            set('availability', e.target.checked ? 'in_stock' : '')
          }
        />
      </label>

      {/* Clear Action */}
      <button
        type="button"
        onClick={clearAll}
        className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-[#10243A]"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Clear all filters
      </button>
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[270px_1fr]">
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block">
        <div className="sticky top-24 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm">
          <div className="h-1 w-full bg-gradient-to-r from-[#10243A] via-[#245B82] to-[#F28C28]" />
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#10243A]">
              <SlidersHorizontal className="h-4 w-4 text-[#F28C28]" />
              Filters
            </div>
            {activeCount > 0 && (
              <span className="rounded-full bg-[#F28C28]/15 px-2 py-0.5 text-[11px] font-bold text-[#C96A0E]">
                {activeCount} active
              </span>
            )}
          </div>
          <div className="p-5">{Filters}</div>
        </div>
      </aside>

      {/* Main Results Column */}
      <div className="min-w-0">
        {/* Search & Sort Toolbar */}
        <div className="mb-5 rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs sm:p-3.5">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-[200px] flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-2.5 pl-10 pr-9 text-sm text-[#172B3A] placeholder:text-slate-400 outline-none transition focus:border-[#245B82] focus:bg-white focus:ring-2 focus:ring-[#245B82]/15"
                placeholder="Search name or part number..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search products"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-200/70 hover:text-slate-700"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <select
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#10243A] outline-none transition focus:border-[#245B82] focus:bg-white focus:ring-2 focus:ring-[#245B82]/15"
                value={f.sort}
                onChange={(e) => set('sort', e.target.value)}
                aria-label="Sort"
              >
                <option value="name">Sort: Name</option>
                <option value="sku">Sort: Part number</option>
                <option value="newest">Sort: Newest</option>
              </select>

              <button
                type="button"
                onClick={() => setDrawer(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#10243A] transition hover:bg-slate-50 lg:hidden"
              >
                <Filter className="h-4 w-4 text-[#F28C28]" />
                <span>Filters</span>
                {activeCount > 0 && (
                  <span className="rounded-full bg-[#10243A] px-1.5 py-0.5 text-[10px] font-bold text-white">
                    {activeCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Active Filter Chips */}
          {activeFilters.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
              {activeFilters.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => set(chip.key, '')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#245B82]/20 bg-[#245B82]/5 px-3 py-1 text-xs font-semibold text-[#10243A] transition hover:border-[#F28C28]/40 hover:bg-[#F28C28]/10"
                >
                  <span>{chip.label}</span>
                  <X className="h-3 w-3 text-slate-500" />
                </button>
              ))}
              <button
                type="button"
                onClick={clearAll}
                className="text-xs font-semibold text-[#245B82] transition hover:text-[#F28C28]"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* Results Count */}
        {!loading && !error && data?.length > 0 && meta?.total != null && (
          <p className="mb-4 text-xs font-semibold text-slate-500">
            Showing{' '}
            <span className="text-[#10243A]">{data.length}</span> of{' '}
            <span className="text-[#10243A]">{meta.total}</span> products
          </p>
        )}

        {/* Product Grid / States */}
        {error ? (
          <ErrorBox message={error} onRetry={reload} />
        ) : loading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-80 rounded-2xl" />
            ))}
          </div>
        ) : !data?.length ? (
          <div className="rounded-3xl border border-slate-200/90 bg-white p-8 shadow-xs">
            <Empty
              title="No products match"
              hint="Try removing a filter or searching a different part number."
            />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {data.map((p) => (
                <ProductCard key={p.id} p={p} base={base} />
              ))}
            </div>

            {meta?.last_page > 1 && (
              <div className="mt-10 flex items-center justify-center gap-3 text-sm">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={f.page <= 1}
                  onClick={() => setF((s) => ({ ...s, page: s.page - 1 }))}
                >
                  Previous
                </Button>
                <span className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-bold text-[#10243A] shadow-2xs">
                  Page {meta.page} of {meta.last_page}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={f.page >= meta.last_page}
                  onClick={() => setF((s) => ({ ...s, page: s.page + 1 }))}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Mobile / Tablet Slide-Over Filter Drawer */}
      {drawer && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
        >
          <button
            type="button"
            aria-label="Close filters backdrop"
            onClick={() => setDrawer(false)}
            className="fixed inset-0 bg-[#0B192C]/65 backdrop-blur-xs"
          />
          <div
            className="relative z-10 flex h-dvh w-full max-w-xs flex-col overflow-hidden bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1 w-full shrink-0 bg-gradient-to-r from-[#10243A] via-[#245B82] to-[#F28C28]" />
            <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-5 py-4">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#10243A]">
                <SlidersHorizontal className="h-4 w-4 text-[#F28C28]" />
                Filters
                {activeCount > 0 && (
                  <span className="rounded-full bg-[#F28C28]/15 px-2 py-0.5 text-[11px] font-bold text-[#C96A0E]">
                    {activeCount}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setDrawer(false)}
                aria-label="Close filters"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 hover:text-[#10243A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto p-5">{Filters}</div>
            <div className="shrink-0 border-t border-slate-200 bg-[#F8FAFC] p-4">
              <button
                type="button"
                onClick={() => setDrawer(false)}
                className="w-full rounded-xl bg-[#10243A] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#245B82]"
              >
                Show results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}