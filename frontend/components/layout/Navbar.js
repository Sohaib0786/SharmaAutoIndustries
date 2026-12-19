'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  ArrowUpRight,
  Cable,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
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
  const [scrolled, setScrolled] = useState(false);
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
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
              className="fixed inset-0 h-full w-full bg-[#0B192C]/70 backdrop-blur-sm transition-opacity"
            />

            {/* Sliding Drawer Panel */}
            <div
              id="mobile-navigation"
              className="relative z-10 ml-auto flex h-dvh w-full max-w-sm flex-col overflow-hidden border-l border-slate-200/80 bg-white shadow-2xl"
            >
              {/* Top Accent Bar */}
              <div className="h-1 w-full shrink-0 bg-gradient-to-r from-[#10243A] via-[#245B82] to-[#F28C28]" />

              {/* Drawer Header */}
              <div className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-200/80 px-4 py-4 sm:px-5">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="flex min-w-0 items-center gap-2.5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#10243A] to-[#245B82] text-[#F28C28] shadow-sm">
                    <Cable className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block truncate text-sm font-extrabold text-[#10243A]">
                      {SITE.name}
                    </span>
                    <span className="block text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                      B2B Electrical
                    </span>
                  </div>
                </Link>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 shrink-0 touch-manipulation items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:border-slate-300 hover:bg-slate-100 hover:text-[#10243A]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Scrollable Links */}
              <nav
                aria-label="Mobile navigation links"
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4 sm:px-4"
              >
                <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                  Navigation
                </p>
                <ul className="space-y-1">
                  {NAV_LINKS.map(({ label, href }) => {
                    const active = isActive(href);
                    return (
                      <li key={href}>
                        <Link
                          href={href}
                          aria-current={active ? 'page' : undefined}
                          onClick={() => setOpen(false)}
                          className={`group flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-semibold transition ${
                            active
                              ? 'bg-[#10243A] text-white shadow-sm'
                              : 'text-slate-700 hover:bg-slate-100 hover:text-[#10243A]'
                          }`}
                        >
                          <span>{label}</span>
                          <ArrowRight
                            className={`h-4 w-4 transition-transform ${
                              active
                                ? 'text-[#F28C28]'
                                : 'text-slate-300 group-hover:translate-x-0.5 group-hover:text-[#F28C28]'
                            }`}
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Drawer Actions */}
              <div className="shrink-0 space-y-2.5 border-t border-slate-200/80 bg-[#F8FAFC] p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
                <Link
                  href={portalHref}
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#10243A] shadow-2xs transition hover:border-[#245B82]/40 hover:bg-slate-50"
                >
                  {user && <UserCheck className="h-4 w-4 text-[#245B82]" />}
                  {user ? 'My Portal' : 'Dealer Login'}
                </Link>
                <Link
                  href="/dealer/rfqs/new"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#E67E22] to-[#F28C28] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#F28C28]/25 transition hover:brightness-105"
                >
                  Get a Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b transition-all duration-300 ${
          scrolled
            ? 'border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-md'
            : 'border-slate-200/70 bg-white/85 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-3.5 sm:px-6 lg:h-[4.35rem] lg:px-8">
          {/* Brand */}
          <Link
            href="/"
            className="group flex min-w-0 flex-1 items-center gap-2.5 text-[#10243A] focus:outline-none sm:flex-none"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#10243A] to-[#245B82] text-[#F28C28] shadow-sm ring-1 ring-[#10243A]/10 transition duration-300 group-hover:scale-105 group-hover:from-[#245B82] group-hover:to-[#10243A] group-hover:text-white">
              <Cable className="h-5 w-5" />
            </span>
            <span className="truncate text-sm font-extrabold tracking-tight sm:text-base xl:text-lg">
              {SITE.name}
            </span>
          </Link>

          {/* Laptop / Desktop Nav (>= 1024px) */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-0.5 rounded-full border border-slate-200/70 bg-slate-50/80 p-1 lg:flex xl:gap-1"
          >
            {NAV_LINKS.map(({ label, href }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition xl:px-3.5 xl:text-sm ${
                    active
                      ? 'bg-[#10243A] text-white shadow-xs'
                      : 'text-slate-600 hover:bg-white hover:text-[#10243A]'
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
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#10243A] shadow-2xs transition hover:border-[#245B82]/40 hover:bg-slate-50 xl:px-3.5 xl:text-sm"
            >
              {user && <UserCheck className="h-4 w-4 text-[#245B82]" />}
              {user ? 'My Portal' : 'Dealer Login'}
            </Link>
            <Link
              href="/dealer/rfqs/new"
              className="group inline-flex shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#E67E22] to-[#F28C28] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-[#F28C28]/20 transition hover:brightness-105 xl:px-4.5 xl:text-sm"
            >
              Get a Quote
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Phone & Tablet Controls (< 1024px) */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <Link
              href="/dealer/rfqs/new"
              className="hidden items-center justify-center whitespace-nowrap rounded-xl bg-[#F28C28] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#dc7a1b] sm:inline-flex"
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
              className="inline-flex h-10 w-10 shrink-0 touch-manipulation items-center justify-center rounded-xl border border-slate-200 bg-white text-[#10243A] shadow-2xs transition hover:bg-slate-100 active:scale-95"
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
    <footer className="relative isolate w-full overflow-hidden border-t border-white/10 bg-[#0B192C] text-slate-300">
      {/* Subtle Top Gradient Accent & Blueprint Grid */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#10243A] via-[#245B82] to-[#F28C28]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:40px_40px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-10 -z-10 h-80 w-80 rounded-full bg-[#F28C28]/10 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-5">
            <Link href="/" className="group inline-flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#245B82] to-[#10243A] text-sm font-extrabold tracking-wider text-white ring-1 ring-white/15 transition duration-300 group-hover:from-[#F28C28] group-hover:to-[#E67E22]">
                SA
              </span>
              <div className="min-w-0">
                <p className="truncate text-base font-extrabold tracking-tight text-white sm:text-lg">
                  {SITE.name}
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FFB266]">
                  Automotive Electrical &amp; Harnesses
                </p>
              </div>
            </Link>

            <p className="max-w-md text-sm leading-relaxed text-slate-300/90">
              {SITE.tagline}
            </p>

            <div className="flex flex-col items-stretch gap-2.5 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <span className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 backdrop-blur-xs sm:justify-start sm:py-1.5">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]" />
                B2B &amp; Custom RFQ Ready
              </span>
              <Link
                href="/dealer/rfqs/new"
                className="group inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#E67E22] to-[#F28C28] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-[#F28C28]/20 transition hover:brightness-105 sm:justify-start sm:py-1.5"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Request Quote
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Explore Links */}
          <nav aria-label="Explore" className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Explore
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-1">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-1 py-0.5 text-slate-300 transition hover:text-[#FFB266]"
                  >
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Portals */}
          <nav aria-label="Portals" className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Portals
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {PORTAL_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-flex items-center gap-1 py-0.5 text-slate-300 transition hover:text-[#FFB266]"
                  >
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Contact
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-3.5 text-sm sm:grid-cols-2 lg:grid-cols-1">
              <li className="flex items-start gap-2.5 sm:col-span-2 lg:col-span-1">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/5 text-[#F28C28] ring-1 ring-white/10">
                  <MapPin className="h-3.5 w-3.5" />
                </span>
                <span className="leading-snug text-slate-300">
                  {SITE.address}
                </span>
              </li>
              {SITE.phone && (
                <li className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/5 text-[#F28C28] ring-1 ring-white/10">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  <a
                    href={`tel:${SITE.phone.replace(/\s+/g, '')}`}
                    className="transition hover:text-[#FFB266]"
                  >
                    {SITE.phone}
                  </a>
                </li>
              )}
              {SITE.email && (
                <li className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/5 text-[#F28C28] ring-1 ring-white/10">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="break-all transition hover:text-[#FFB266]"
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
      <div className="border-t border-white/10 bg-[#07111F]">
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