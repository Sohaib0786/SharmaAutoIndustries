import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  Package,
  ShieldCheck,
} from 'lucide-react';
import { ProductBrowser } from '@/components/catalog/ProductBrowser';
import { IMAGES } from '@/lib/siteConfig';

export const metadata = {
  title: 'Products – Sharma Auto Industries',
  description:
    'Browse automotive wire harnesses, connectors, lamp socket plates, horns, and crimped assemblies. Log in for dealer pricing.',
};

const HIGHLIGHTS = [
  '9 product categories',
  '12V / 24V automotive specs',
  'QC checked before dispatch',
];

export default function ProductsPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#F4F6F9] text-[#172B3A]">
      {/* Hero Banner */}
      <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#0B192C] text-white">
        {/* Background Image & Gradient Overlays */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={IMAGES.connector}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B192C]/95 via-[#10243A]/90 to-[#0B192C]/75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:44px_44px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-[#F28C28]/15 blur-3xl"
        />

         <div className="pointer-events-none absolute -left-24 top-10 -z-10 h-72 w-72 rounded-full bg-[#F28C28]/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 -z-10 h-80 w-80 rounded-full bg-sky-500/20 blur-3xl" />

      {/* ===== Animated wires ===== */}
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 w-full opacity-70 sm:h-56"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path className="wire wire-1" d="M0 150 C 240 60, 420 220, 720 130 S 1200 40, 1440 120" stroke="#F28C28" strokeWidth="2.5" strokeLinecap="round" />
        <path className="wire wire-2" d="M0 185 C 300 120, 520 230, 800 170 S 1240 110, 1440 175" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        <path className="wire wire-3" d="M0 110 C 200 170, 460 60, 760 100 S 1180 190, 1440 80" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" />
      </svg>


        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            {/* Left Copy */}
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F28C28]/35 bg-[#F28C28]/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FFB266] backdrop-blur-sm">
                <Package className="h-3.5 w-3.5" />
                Automotive Electrical Catalog
              </span>

              <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                Product{' '}
                <span className="bg-gradient-to-r from-[#F28C28] to-[#FFB347] bg-clip-text text-transparent">
                  Catalog
                </span>
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base lg:text-lg">
                Wire harnesses, connectors, lamp socket plates, horns, and
                crimped assemblies built to exact automotive specifications.
              </p>

              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 text-xs font-semibold text-slate-200 sm:text-sm">
                {HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4ADE80]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Dealer Pricing Notice Card */}
            <div className="w-full shrink-0 rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-md sm:max-w-md lg:w-80">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F28C28]/20 text-[#FFB266]">
                  <Lock className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-white">
                    Dealer Pricing
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Tiered wholesale pricing and online ordering are visible
                    after login.
                  </p>
                </div>
              </div>
              <Link
                href="/login"
                className="group mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#E67E22] to-[#F28C28] px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-[#F28C28]/20 transition hover:brightness-105"
              >
                Dealer Login
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>

          <div className='mt-5 md:mt-10 lg:mt-24'></div>

        {/* Wire "current flow" animation */}
      {/* <style>{`
        .wire { stroke-dasharray: 14 18; animation: wire-flow 3.2s linear infinite; }
        .wire-2 { animation-duration: 4.4s; animation-direction: reverse; }
        .wire-3 { animation-duration: 5.6s; }
        @keyframes wire-flow { to { stroke-dashoffset: -64; } }
        @media (prefers-reduced-motion: reduce) { .wire { animation: none; } }
      `}</style> */}
      </section>




      {/* Catalog Workspace */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <ProductBrowser />

        {/* Subtle Custom RFQ Callout at Bottom */}
        <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#10243A] text-[#F28C28] sm:flex">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <div>
              <h2 className="text-lg font-extrabold tracking-tight text-[#10243A] sm:text-xl">
                Can&apos;t find the exact SKU or harness layout?
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Upload your wiring diagram or pinout and our team will quote a
                custom assembly.
              </p>
            </div>
          </div>
          <Link
            href="/dealer/rfqs/new"
            className="group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#10243A] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#245B82] sm:w-auto"
          >
            Request Custom RFQ
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </main>
  );
}