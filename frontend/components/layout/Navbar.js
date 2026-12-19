'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowUpRight,
  Cable,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import { useApp } from '@/context/Providers';
import { SITE } from '@/lib/siteConfig';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Manufacturing', href: '/manufacturing' },
  { label: 'Custom Solutions', href: '/dealer/rfqs/new' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const PORTAL_LINKS = [
  { label: 'Dealer Portal', href: '/dealer/dashboard' },
  { label: 'Request Custom RFQ', href: '/dealer/rfqs/new' },
  { label: 'Admin ERP', href: '/admin/dashboard' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const wasOpenRef = useRef(false);
  const pathname = usePathname();
  const { user } = useApp();

  const portalHref = user
    ? user.role === 'DEALER'
      ? '/dealer/dashboard'
      : '/admin/dashboard'
    : '/login';

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        menuButtonRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const isActive = (href) =>
    href === '/'
      ? pathname === '/'
      : pathname === href || pathname.startsWith(`${href}/`);

  const drawer =
    mounted && open
      ? createPortal(
          <div
            className="fixed inset-0 z-[999] flex lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            {/* Backdrop */}
            <button
              type="button"
              aria-label="Close navigation backdrop"
              onClick={() => setOpen(false)}
              className="fixed inset-0 h-full w-full bg-[#10243A]/60 backdrop-blur-xs"
            />

            {/* Sliding Drawer Panel */}
            <div
              id="mobile-navigation"
              className="relative z-10 ml-auto flex h-dvh w-full max-w-sm flex-col overflow-hidden bg-white shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-200 px-4 py-4 sm:px-5">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="flex min-w-0 items-center gap-2.5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#10243A] text-[#F28C28]">
                    <Cable className="h-4 w-4" />
                  </span>
                  <span className="truncate text-sm font-bold text-[#10243A]">
                    {SITE.name}
                  </span>
                </Link>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 shrink-0 touch-manipulation items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-100 hover:text-[#10243A]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Scrollable Links */}
              <nav
                aria-label="Mobile navigation links"
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4 sm:px-4"
              >
                <ul className="space-y-1">
                  {NAV_LINKS.map(({ label, href }) => {
                    const active = isActive(href);
                    return (
                      <li key={href}>
                        <Link
                          href={href}
                          aria-current={active ? 'page' : undefined}
                          onClick={() => setOpen(false)}
                          className={`block rounded-lg px-3.5 py-3 text-sm font-semibold transition ${
                            active
                              ? 'bg-[#10243A] text-white'
                              : 'text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Drawer Actions */}
              <div className="shrink-0 space-y-2.5 border-t border-slate-200 bg-slate-50 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
                <Link
                  href={portalHref}
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#10243A] transition hover:bg-slate-100"
                >
                  {user && <UserCheck className="h-4 w-4 text-[#245B82]" />}
                  {user ? 'My Portal' : 'Dealer Login'}
                </Link>
                <Link
                  href="/dealer/rfqs/new"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center rounded-lg bg-[#F28C28] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#dc7a1b]"
                >
                  Get a Quote
                </Link>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-3.5 sm:px-6 lg:h-[4.25rem] lg:px-8">
          {/* Brand */}
          <Link
            href="/"
            className="group flex min-w-0 flex-1 items-center gap-2 text-[#10243A] focus:outline-none sm:flex-none sm:gap-2.5"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#10243A] text-[#F28C28] shadow-sm transition group-hover:bg-[#245B82] group-hover:text-white">
              <Cable className="h-5 w-5" />
            </span>
            <span className="truncate text-sm font-extrabold tracking-tight sm:text-base xl:text-lg">
              {SITE.name}
            </span>
          </Link>

          {/* Laptop / Desktop Nav (>= 1024px) */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-0.5 lg:flex xl:gap-1"
          >
            {NAV_LINKS.map(({ label, href }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={`whitespace-nowrap rounded-md px-2.5 py-2 text-xs font-semibold transition xl:px-3 xl:text-sm ${
                    active
                      ? 'bg-[#10243A]/5 text-[#10243A] ring-1 ring-[#245B82]/20'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#10243A]'
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Laptop / Desktop Actions (>= 1024px) */}
          <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-2.5">
            <Link
              href={portalHref}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-200 px-2.5 py-2 text-xs font-semibold text-[#10243A] transition hover:border-[#245B82]/40 hover:bg-slate-50 xl:px-3 xl:text-sm"
            >
              {user && <UserCheck className="h-4 w-4 text-[#245B82]" />}
              {user ? 'My Portal' : 'Dealer Login'}
            </Link>
            <Link
              href="/dealer/rfqs/new"
              className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-md bg-[#F28C28] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#dc7a1b] xl:px-4 xl:text-sm"
            >
              Get a Quote
            </Link>
          </div>

          {/* Phone & Tablet Controls (< 1024px) */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <Link
              href="/dealer/rfqs/new"
              className="hidden items-center justify-center whitespace-nowrap rounded-md bg-[#F28C28] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#dc7a1b] sm:inline-flex"
            >
              Get a Quote
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              className="inline-flex h-10 w-10 shrink-0 touch-manipulation items-center justify-center rounded-lg border border-slate-200 text-[#10243A] transition hover:bg-slate-100 active:scale-95"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>
      {drawer}
    </>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-white/10 bg-[#10243A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-5">
            <Link href="/" className="group inline-flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#245B82] text-sm font-bold tracking-wider text-white ring-1 ring-white/15 transition group-hover:bg-[#F28C28]">
                SA
              </span>
              <div className="min-w-0">
                <p className="truncate text-base font-extrabold tracking-tight text-white sm:text-lg">
                  {SITE.name}
                </p>
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400">
                  Automotive Electrical &amp; Harnesses
                </p>
              </div>
            </Link>

            <p className="max-w-md text-sm leading-relaxed text-slate-300/90">
              {SITE.tagline}
            </p>

            <div className="flex flex-col items-stretch gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
              <span className="inline-flex items-center justify-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-200 sm:justify-start sm:py-1">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#F28C28]" />
                B2B &amp; Custom RFQ Ready
              </span>
              <Link
                href="/dealer/rfqs/new"
                className="inline-flex items-center justify-center gap-1 rounded-md bg-[#F28C28] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#dc7a1b] sm:justify-start sm:px-3 sm:py-1.5"
              >
                Request Quote
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Explore Links */}
          <nav aria-label="Explore" className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Explore
            </h2>
            <ul className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-1">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-block py-0.5 transition hover:text-[#F28C28]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Portals */}
          <nav aria-label="Portals" className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Portals
            </h2>
            <ul className="mt-3.5 space-y-2 text-sm">
              {PORTAL_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-block py-0.5 transition hover:text-[#F28C28]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Contact
            </h2>
            <ul className="mt-3.5 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2 lg:grid-cols-1">
              <li className="flex items-start gap-2.5 sm:col-span-2 lg:col-span-1">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C28]" />
                <span className="leading-snug">{SITE.address}</span>
              </li>
              {SITE.phone && (
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#F28C28]" />
                  <a
                    href={`tel:${SITE.phone.replace(/\s+/g, '')}`}
                    className="transition hover:text-[#F28C28]"
                  >
                    {SITE.phone}
                  </a>
                </li>
              )}
              {SITE.email && (
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#F28C28]" />
                  <a
                    href={`mailto:${SITE.email}`}
                    className="break-all transition hover:text-[#F28C28]"
                  >
                    {SITE.email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className=" bg-[#0b1929]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-center sm:text-left">
            &copy; {year} {SITE.name}. Demo build &mdash; contact details are
            placeholders.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}