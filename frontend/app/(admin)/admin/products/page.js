'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button, Card, DataTable, ErrorBox, Field, Modal, PageHeader, Badge } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { api } from '@/lib/api';
import { useApp } from '@/context/Providers';
import { money } from '@/lib/utils';

export default function AdminProducts() {
  const { user, toast } = useApp();
  const [page, setPage] = useState(1);
  const { data, meta, loading, error, reload } = useApi(`/products?per_page=15&page=${page}`);
  const cats = useApi('/categories');
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState(null);
  const { register, handleSubmit, reset } = useForm();
  const isAdmin = user?.role === 'ADMIN';
  const save = async (d) => {
    try {
      await api('/products', { method: 'POST', body: { category_id: +d.category_id, sku: d.sku, name: d.name, description: d.description, base_price: +d.base_price, moq: +d.moq, made_to_order: !!d.made_to_order,
        image_url: d.image_url || null, specs: Object.fromEntries((d.specs || '').split('\n').map((l) => l.split(':').map((s) => s.trim())).filter((p) => p[0] && p[1])) } });
      toast('Product created'); setOpen(false); reset(); reload();
    } catch (e) { toast(e.message, 'error'); }
  };
  const archive = async () => { try { await api(`/products/${confirm.id}`, { method: 'DELETE' }); toast('Product archived'); setConfirm(null); reload(); } catch (e) { toast(e.message, 'error'); } };
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  return (
    <>
      <PageHeader title="Products" actions={isAdmin && <Button onClick={() => setOpen(true)}>Add product</Button>} />
      <Card><DataTable loading={loading} rows={data} columns={[
        { key: 'sku', label: 'SKU' }, { key: 'name', label: 'Name' }, { key: 'category_name', label: 'Category' }, { key: 'base_price', label: 'Price', align: 'right', render: (r) => money(r.base_price) },
        { key: 'moq', label: 'MOQ' }, { key: 'stock', label: 'Stock' }, { key: 'availability', label: 'Availability', render: (r) => <Badge status={r.availability === 'in_stock' ? 'ok' : 'in_progress'}>{r.availability}</Badge> },
        ...(isAdmin ? [{ key: 'a', label: '', render: (r) => <Button size="sm" variant="ghost" onClick={() => setConfirm(r)}>Archive</Button> }] : [])]} />
        {meta?.last_page > 1 && <div className="flex justify-center gap-3 border-t p-3 text-sm"><Button size="sm" variant="outline" disabled={page <= 1} onClick={() => setPage(page - 1)}>Prev</Button><span>{meta.page}/{meta.last_page}</span><Button size="sm" variant="outline" disabled={page >= meta.last_page} onClick={() => setPage(page + 1)}>Next</Button></div>}</Card>
      <Modal open={open} onClose={() => setOpen(false)} title="Add product" wide>
        <form onSubmit={handleSubmit(save)} className="grid gap-3 sm:grid-cols-2">
          <Field label="SKU"><input className="input" required {...register('sku')} /></Field><Field label="Name"><input className="input" required {...register('name')} /></Field>
          <Field label="Category"><select className="input" required {...register('category_id')}>{cats.data?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></Field>
          <Field label="Image path"><input className="input" placeholder="/images/horn-set.jpg" {...register('image_url')} /></Field>
          <Field label="Base price (₹)"><input type="number" step="0.01" min="0" className="input" required {...register('base_price')} /></Field><Field label="MOQ"><input type="number" min="1" defaultValue={1} className="input" {...register('moq')} /></Field>
          <div className="sm:col-span-2"><Field label="Specifications (one per line, key: value)"><textarea rows={4} className="input" placeholder={'voltage: 12V\npin_count: 6'} {...register('specs')} /></Field></div>
          <div className="sm:col-span-2"><Field label="Description"><textarea rows={2} className="input" {...register('description')} /></Field></div>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" {...register('made_to_order')} />Made to order</label>
          <div className="text-right sm:col-span-2"><Button type="submit">Save product</Button></div></form></Modal>
      <Modal open={!!confirm} onClose={() => setConfirm(null)} title="Archive product?"><p className="mb-4 text-sm">{confirm?.sku} will be hidden from the catalog. Order and BOM history is preserved.</p><div className="flex justify-end gap-2"><Button variant="outline" onClick={() => setConfirm(null)}>Cancel</Button><Button variant="danger" onClick={archive}>Archive</Button></div></Modal>
    </>
  );
}
