'use client';
import { Loader2, PackageOpen, X } from 'lucide-react';
import { cn, label, tone } from '@/lib/utils';

export function Button({ variant = 'primary', size = 'md', loading, className, children, ...p }) {
  const v = {
    primary: 'bg-accent text-white hover:bg-accent-600',
    secondary: 'bg-navy text-white hover:bg-navy-800',
    outline: 'border border-slate-300 bg-white text-ink hover:bg-slate-50',
    ghost: 'text-steel hover:bg-steel-100',
    danger: 'bg-danger text-white hover:bg-red-700',
  }[variant];
  const s = { sm: 'px-3 py-1.5 text-xs', md: 'px-4 py-2 text-sm', lg: 'px-6 py-3 text-base' }[size];
  return (
    <button {...p} disabled={loading || p.disabled}
      className={cn('inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition disabled:cursor-not-allowed disabled:opacity-50', v, s, className)}>
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}{children}
    </button>
  );
}

export const Card = ({ className, children, ...p }) => <div {...p} className={cn('rounded-xl border border-slate-200 bg-white shadow-card', className)}>{children}</div>;

export function Badge({ status, children }) {
  const c = { green: 'bg-green-50 text-green-700', red: 'bg-red-50 text-red-700', amber: 'bg-amber-50 text-amber-700', blue: 'bg-steel-100 text-steel' }[tone(status)];
  return <span className={cn('inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold', c)}>{children || label(status)}</span>;
}

export const Skeleton = ({ className }) => <div className={cn('animate-pulse rounded-md bg-slate-200', className)} />;

export function Empty({ title = 'Nothing here yet', hint, action }) {
  return (
    <div className="flex flex-col items-center gap-2 px-6 py-14 text-center">
      <div className="rounded-full bg-steel-100 p-4 text-steel"><PackageOpen className="h-7 w-7" /></div>
      <p className="font-semibold">{title}</p>{hint && <p className="max-w-sm text-sm text-muted">{hint}</p>}{action}
    </div>
  );
}

export function ErrorBox({ message, onRetry }) {
  return <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{message} {onRetry && <button onClick={onRetry} className="ml-2 font-semibold underline">Retry</button>}</div>;
}

export function StatCard({ label: l, value, icon: Icon, hint, loading }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{l}</p>
        {Icon && <span className="rounded-lg bg-steel-100 p-2 text-steel"><Icon className="h-4 w-4" /></span>}
      </div>
      {loading ? <Skeleton className="mt-3 h-8 w-24" /> : <p className="mt-2 text-2xl font-extrabold text-navy">{value}</p>}
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </Card>
  );
}

/** Responsive table: scrolls horizontally on small screens. columns: [{key,label,render,align}] */
export function DataTable({ columns, rows, loading, empty }) {
  if (loading) return <div className="space-y-2 p-4">{[...Array(5)].map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}</div>;
  if (!rows?.length) return empty || <Empty />;
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b bg-slate-50 text-xs uppercase tracking-wide text-muted">
          <tr>{columns.map((c) => <th key={c.key} className={cn('whitespace-nowrap px-4 py-3 font-semibold', c.align === 'right' && 'text-right')}>{c.label}</th>)}</tr>
        </thead>
        <tbody className="divide-y">
          {rows.map((r, i) => (
            <tr key={r.id ?? i} className="hover:bg-slate-50/70">
              {columns.map((c) => <td key={c.key} className={cn('px-4 py-3 align-middle', c.align === 'right' && 'text-right')}>{c.render ? c.render(r) : r[c.key] ?? '—'}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Modal({ open, onClose, title, children, wide }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className={cn('max-h-[90vh] w-full overflow-y-auto rounded-xl bg-white p-6 shadow-xl', wide ? 'max-w-3xl' : 'max-w-md')}>
        <div className="mb-4 flex items-center justify-between"><h3 className="text-lg font-bold">{title}</h3>
          <button onClick={onClose} aria-label="Close" className="rounded p-1 hover:bg-slate-100"><X className="h-5 w-5" /></button></div>
        {children}
      </div>
    </div>
  );
}

export function Field({ label: l, error, children }) {
  return <div><label className="label">{l}</label>{children}{error && <p className="mt-1 text-xs text-danger">{error}</p>}</div>;
}

export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div><h1 className="text-2xl font-extrabold text-navy">{title}</h1>{subtitle && <p className="text-sm text-muted">{subtitle}</p>}</div>
      <div className="flex gap-2">{actions}</div>
    </div>
  );
}
