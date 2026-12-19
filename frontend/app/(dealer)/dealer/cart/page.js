'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Trash2 } from 'lucide-react';
import { Button, Card, Empty, Field, PageHeader } from '@/components/ui';
import { useApp } from '@/context/Providers';
import { api } from '@/lib/api';
import { checkoutSchema } from '@/lib/validations';

export default function CartPage() {
  const { cart, setQty, removeItem, clearCart, toast } = useApp();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(checkoutSchema) });
  const place = async (d) => {
    setBusy(true);
    try {
      // Only product ids + quantities are sent – the server calculates prices, GST, shipping and validates MOQ & stock.
      const j = await api('/orders', { method: 'POST', body: { ...d, gstin: d.gstin || null, items: cart.map((i) => ({ product_id: i.id, quantity: i.qty })) } });
      clearCart(); toast(`Order ${j.data.order_no} placed`); router.push('/dealer/orders');
    } catch (e) { toast(e.message, 'error'); } finally { setBusy(false); }
  };
  if (!cart.length) return <><PageHeader title="Cart" /><Card><Empty title="Your cart is empty" hint="Browse the wholesale catalog to add products." action={<Link href="/dealer/catalog"><Button>Open catalog</Button></Link>} /></Card></>;
  return (
    <>
      <PageHeader title="Cart & Checkout" subtitle="Final pricing (tiers, GST, shipping) is calculated by the server when you place the order." />
      <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <Card className="divide-y">{cart.map((i) => (
          <div key={i.id} className="flex items-center gap-4 p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={i.image_url} alt="" className="h-16 w-16 rounded object-cover" />
            <div className="flex-1"><p className="font-semibold">{i.name}</p><p className="text-xs text-muted">{i.sku} · MOQ {i.moq}</p></div>
            <input type="number" min={i.moq} value={i.qty} onChange={(e) => setQty(i.id, +e.target.value)} className="input w-24" aria-label={`Quantity ${i.sku}`} />
            <button onClick={() => removeItem(i.id)} aria-label={`Remove ${i.sku}`} className="text-danger"><Trash2 className="h-4 w-4" /></button>
          </div>))}</Card>
        <Card className="p-5"><form onSubmit={handleSubmit(place)} className="space-y-3" noValidate>
          <Field label="Billing name" error={errors.billing_name?.message}><input className="input" {...register('billing_name')} /></Field>
          <Field label="GSTIN" error={errors.gstin?.message}><input className="input uppercase" {...register('gstin')} placeholder="07AAAAA0000A1Z5" /></Field>
          <Field label="Billing address"><textarea rows={2} className="input" {...register('billing_address')} /></Field>
          <Field label="Shipping address" error={errors.shipping_address?.message}><textarea rows={2} className="input" {...register('shipping_address')} /></Field>
          <Field label="PO number"><input className="input" {...register('po_number')} /></Field>
          <Field label="Payment terms"><select className="input" {...register('payment_terms')}><option>Net 30</option><option>Net 15</option><option>Advance</option></select></Field>
          <Field label="Delivery instructions / notes"><textarea rows={2} className="input" {...register('delivery_instructions')} /></Field>
          <Button type="submit" loading={busy} className="w-full">Place order</Button>
        </form></Card>
      </div>
    </>
  );
}
