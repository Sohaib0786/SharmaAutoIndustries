'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Cable } from 'lucide-react';
import { Button, Card, Field } from '@/components/ui';
import { useApp } from '@/context/Providers';
import { loginSchema } from '@/lib/validations';

const DEMO = [['Admin', 'admin@sharma.test'], ['Production', 'production@sharma.test'], ['QC', 'qc@sharma.test'], ['Dealer', 'dealer@demo.test'], ['Viewer', 'viewer@sharma.test']];

export default function LoginPage() {
  const { login, toast } = useApp();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const { register, handleSubmit, setValue, formState: { errors } } = useForm({ resolver: zodResolver(loginSchema) });
  const onSubmit = async (d) => {
    setBusy(true);
    try { const u = await login(d.email, d.password); router.push(u.role === 'DEALER' ? '/dealer/dashboard' : '/admin/dashboard'); }
    catch (e) { toast(e.message, 'error'); } finally { setBusy(false); }
  };
  return (
    <div className="tech-lines flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md p-8">
        <Link href="/" className="mb-6 flex items-center gap-2 font-extrabold text-navy"><span className="rounded-lg bg-navy p-1.5 text-accent"><Cable className="h-5 w-5" /></span>Sharma Auto Industries</Link>
        <h1 className="text-xl font-extrabold">Sign in</h1><p className="mb-5 text-sm text-muted">Dealer and staff access. Accounts are created by an administrator.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <Field label="Email" error={errors.email?.message}><input className="input" type="email" autoComplete="username" {...register('email')} /></Field>
          <Field label="Password" error={errors.password?.message}><input className="input" type="password" autoComplete="current-password" {...register('password')} /></Field>
          <Button type="submit" loading={busy} className="w-full">Sign in</Button>
        </form>
        <div className="mt-6 rounded-lg bg-slate-50 p-3 text-xs text-muted">
          <p className="mb-1 font-semibold">Local demo accounts (password: Password@123)</p>
          <div className="flex flex-wrap gap-1.5">{DEMO.map(([n, e]) => <button key={e} type="button" onClick={() => setValue('email', e) || setValue('password', 'Password@123')} className="rounded bg-white px-2 py-1 font-semibold text-steel ring-1 ring-slate-200 hover:bg-steel-100">{n}</button>)}</div>
        </div>
      </Card>
    </div>
  );
}
