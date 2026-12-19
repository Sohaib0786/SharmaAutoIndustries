'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Cable, LogOut, Menu, ShoppingCart, X } from 'lucide-react';
import { useApp } from '@/context/Providers';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui';

/** Auth-guarded sidebar layout used by both the dealer portal and the admin ERP. */
export function PortalShell({ nav, allow, title, children }) {
  const { user, ready, logout, cart } = useApp();
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!ready) return;
    if (!user) router.replace('/login');
    else if (!allow(user.role)) router.replace(user.role === 'DEALER' ? '/dealer/dashboard' : '/admin/dashboard');
  }, [ready, user, router, allow]);

  if (!ready || !user || !allow(user.role)) return <div className="p-10"><Skeleton className="h-10 w-64" /></div>;

  const items = nav.filter((n) => !n.roles || n.roles.includes(user.role) || user.role === 'ADMIN');
  const Side = (
    <aside className="flex h-full w-64 flex-col bg-navy text-slate-300">
      <Link href="/" className="flex items-center gap-2 px-5 py-5 font-extrabold text-white"><Cable className="h-5 w-5 text-accent" />{title}</Link>
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3" aria-label="Portal">
        {items.map(({ href, text, icon: Icon }) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}
            className={cn('flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold hover:bg-white/10', path.startsWith(href) && 'bg-accent text-white hover:bg-accent')}>
            <Icon className="h-4 w-4" />{text}
          </Link>
        ))}
      </nav>
      <div className="border-t border-white/10 p-4 text-sm">
        <p className="font-semibold text-white">{user.name}</p><p className="text-xs">{user.role}</p>
        <button onClick={async () => { await logout(); router.push('/'); }} className="mt-3 flex items-center gap-2 text-xs hover:text-accent"><LogOut className="h-4 w-4" />Sign out</button>
      </div>
    </aside>
  );
  return (
    <div className="flex min-h-screen">
      <div className="sticky top-0 hidden h-screen lg:block">{Side}</div>
      {open && <div className="fixed inset-0 z-50 flex bg-navy/60 lg:hidden" onClick={() => setOpen(false)}><div onClick={(e) => e.stopPropagation()}>{Side}</div></div>}
      <div className="min-w-0 flex-1">
        <div className="flex h-14 items-center justify-between border-b bg-white px-4 lg:hidden">
          <button onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button><span className="font-bold text-navy">{title}</span>
          {user.role === 'DEALER' ? <Link href="/dealer/cart" className="relative"><ShoppingCart />{cart.length > 0 && <span className="absolute -right-2 -top-2 rounded-full bg-accent px-1.5 text-[10px] text-white">{cart.length}</span>}</Link> : <span />}
        </div>
        <div className="p-4 md:p-8">{children}</div>
      </div>
    </div>
  );
}
