import Link from 'next/link';
import {
  ArrowRight,
  Cable,
  CheckCircle2,
  Cpu,
  Factory,
  Gauge,
  Layers,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react';
import { IMAGES } from '@/lib/siteConfig';



export const metadata = {
  title: 'About Us – Sharma Auto Industries',
  description:
    'Learn about Sharma Auto Industries — manufacturer of automotive electrical components, wire harnesses, lamp socket plates, LED signal lamps, and horns for B2B dealers and OEM buyers.',
  keywords: [
    'Sharma Auto Industries',
    'automotive wire harness manufacturer',
    'lamp socket plates',
    'LED signal lamps',
    'automotive horns and buzzers',
    'B2B auto electrical',
  ],
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Us – Sharma Auto Industries',
    description:
      'Precision-built automotive electrical components, custom wire harnesses, and wholesale supply for dealers and OEM buyers.',
    type: 'website',
    siteName: 'Sharma Auto Industries',
  },
};



const CORE_CAPABILITIES = [
  {
    icon: Cable,
    title: 'Custom Wire Harnesses',
    description:
      'Multi-pin connector assemblies, crimped terminals, color-coded leads, and insulated cable looms cut and sleeved to exact project specifications.',
  },
  {
    icon: Layers,
    title: 'Lighting & Socket Assemblies',
    description:
      'Durable lamp socket plates and round LED signal and tail lamps engineered for reliable visibility in commercial and passenger vehicles.',
  },
  {
    icon: Wrench,
    title: 'Horns, Buzzers & Fuse Blocks',
    description:
      'Pre-wired automotive horns, warning buzzers, and inline fuse block assemblies designed for straightforward installation and serviceability.',
  },
  {
    icon: Factory,
    title: 'Batch Production & Sleeving',
    description:
      'Structured automated cutting, stripping, and sleeving workflows supporting repeatable batch consistency, low wastage, and traceable BOMs.',
  },
];



const QUALITY_STEPS = [
  {
    step: '01',
    title: 'Component & BOM Verification',
    detail:
      'Raw copper wire, PVC sleeves, terminals, and connectors are matched against approved Bills of Materials before batch release.',
  },
  {
    step: '02',
    title: 'Controlled Cutting & Crimping',
    detail:
      'Standardized lengths, color coding, and terminal crimps ensure consistent electrical performance across every shift.',
  },
  {
    step: '03',
    title: 'Pre-Dispatch QC Inspection',
    detail:
      'Every finished batch undergoes continuity, pin-mapping, lighting, sound, and visual checks prior to packing and dispatch.',
  },
];



const WHY_PARTNER = [
  'Dedicated B2B catalog with parametric filtering and MOQ support',
  'Fast turnaround on custom wire-harness RFQs and drawings',
  'Batch-level inventory traceability and GST-ready wholesale invoicing',
  'Partial dispatch support and one-click repeat ordering for dealers',
];

export default function About() {
  return (
    <main className="bg-[#F5F7FA] text-[#172B3A]">
      {/* Hero Header */}
      <section className="relative isolate overflow-hidden border-b border-[#F28C28]/20 bg-[#18100C] text-white">
  {/* Subtle Background Photo & Copper-Charcoal Overlays */}
  {/* eslint-disable-next-line @next/next/no-img-element */}
  <img
    src={IMAGES.connector}
    alt=""
    aria-hidden="true"
    className="absolute inset-0 -z-20 h-full w-full object-cover opacity-20 mix-blend-luminosity"
  />
  <div
    aria-hidden="true"
    className="absolute inset-0 -z-10 bg-gradient-to-br from-[#18100C] via-[#2B170E]/92 to-[#3D1F11]/85"
  />
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(242,140,40,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(242,140,40,0.05)_1px,transparent_1px)] bg-[size:44px_44px]"
  />
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-[#F97316]/25 blur-3xl"
  />
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -bottom-28 left-1/4 -z-10 h-72 w-72 rounded-full bg-[#D97706]/15 blur-3xl"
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

  <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
    <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#FB923C]/40 bg-[#EA580C]/20 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FDBA74] backdrop-blur-sm">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          About Sharma Auto Industries
        </span>

        <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
          Precision-Built Automotive Electrical Components &amp;{' '}
          <span className="bg-gradient-to-r from-[#FB923C] via-[#FBBF24] to-[#F59E0B] bg-clip-text text-transparent">
            Wire Harnesses
          </span>
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#E7D8CE] sm:text-lg">
          Sharma Auto Industries supplies dependable electrical assemblies, custom
          wire harnesses, lamp components, and acoustic signaling products to
          automotive dealers, fleet workshops, and wholesale buyers across
          India.
        </p>

        <ul className="mt-7 flex flex-wrap gap-2.5 text-xs font-semibold text-[#FDE8D7]">
          {[
            'OEM & Tier Suppliers',
            'Authorized Dealers',
            'Fleet Workshops',
            'Wholesale Distributors',
          ].map((segment) => (
            <li
              key={segment}
              className="rounded-full border border-[#FB923C]/25 bg-[#F97316]/10 px-3.5 py-1.5 backdrop-blur-sm"
            >
              {segment}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid w-full shrink-0 grid-cols-2 gap-3 sm:max-w-md lg:w-80">
        <div className="rounded-2xl border border-[#FB923C]/25 bg-[#2A170F]/80 p-4 backdrop-blur-md">
          <p className="text-2xl font-extrabold text-white">Pan-India</p>
          <p className="mt-0.5 text-xs font-medium text-[#DFC7B8]">
            B2B Dispatch Network
          </p>
        </div>

             
 
        <div className="rounded-2xl border border-[#FBBF24]/30 bg-[#3B1E10]/85 p-4 backdrop-blur-md">
          <p className="text-2xl font-extrabold text-[#FBBF24]">Custom RFQ</p>
          <p className="mt-0.5 text-xs font-medium text-[#DFC7B8]">
            BOM &amp; Pinout Ready
          </p>
        </div>
      </div>
    </div>
  </div>

  <div className = " mt - 0 md:mt-10">
            
            </div>    
  {/* Wire "current flow" animation */}
      <style>{`
        .wire { stroke-dasharray: 14 18; animation: wire-flow 3.2s linear infinite; }
        .wire-2 { animation-duration: 4.4s; animation-direction: reverse; }
        .wire-3 { animation-duration: 5.6s; }
        @keyframes wire-flow { to { stroke-dashoffset: -64; } }
        @media (prefers-reduced-motion: reduce) { .wire { animation: none; } }
      `}</style>
</section>


      {/* Overview & Partner Highlights */}
      <section className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
  <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
    {/* Left: Editorial Story Card */}
    <div className="relative overflow-hidden rounded-3xl border border-[#E8DDD3] bg-white p-6 shadow-sm sm:p-8 lg:col-span-7 lg:p-10">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#18100C] via-[#EA580C] to-[#F59E0B]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#F97316]/10 blur-3xl"
      />

      <span className="inline-flex items-center gap-2 rounded-full border border-[#FB923C]/30 bg-[#FFF7ED] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#C2410C]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C]" />
        Company Profile
      </span>

      <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-[#18100C] sm:text-3xl">
        Who We Are
      </h2>

      <div className="mt-4 space-y-4 text-sm leading-7 text-[#4A3B32] sm:text-base">
        <p>
          Built around practical engineering and disciplined shop-floor
          execution, Sharma Auto Industries focuses on the electrical backbone of
          everyday vehicles. From multi-pin crimped wire harnesses and insulated
          cable looms to lamp socket plates, LED signal lamps, and horn
          assemblies with fuse blocks, every SKU is designed for consistent
          fitment and repeat wholesale supply.
        </p>
        <p>
          Our platform combines a searchable B2B component catalog with a
          structured custom harness RFQ workflow and internal batch
          tracking—helping distributors and OEM buyers order accurately, review
          specifications faster, and stay informed from production to dispatch.
        </p>
      </div>

      {/* Subtle Harness Spec Strip */}
      <div className="mt-7 grid grid-cols-1 gap-3 border-t border-[#EFE4DA] pt-6 sm:grid-cols-3">
        <div className="rounded-2xl bg-[#FBF8F5] px-4 py-3 ring-1 ring-[#E8DDD3]/80">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#9A3412]">
            Focus
          </p>
          <p className="mt-0.5 text-sm font-bold text-[#18100C]">
            Multi-Pin Looms
          </p>
        </div>
        <div className="rounded-2xl bg-[#FBF8F5] px-4 py-3 ring-1 ring-[#E8DDD3]/80">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#9A3412]">
            Workflow
          </p>
          <p className="mt-0.5 text-sm font-bold text-[#18100C]">
            RFQ &amp; Batch Sync
          </p>
        </div>
        <div className="rounded-2xl bg-[#FBF8F5] px-4 py-3 ring-1 ring-[#E8DDD3]/80">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#9A3412]">
            Fitment
          </p>
          <p className="mt-0.5 text-sm font-bold text-[#18100C]">
            Repeat Wholesale
          </p>
        </div>
      </div>
    </div>

    {/* Right: Why Wholesale Buyers Work With Us */}
    <div className="relative overflow-hidden rounded-3xl border border-[#3B1E10] bg-gradient-to-b from-[#18100C] via-[#22140D] to-[#2B170E] p-6 text-white shadow-xl shadow-[#18100C]/10 sm:p-8 lg:col-span-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-[#F59E0B]/15 blur-3xl"
      />

      <div className="flex items-center justify-between gap-2">
        <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#FDBA74]">
          Why Wholesale Buyers Work With Us
        </h2>
        <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#FDE8D7]">
          B2B Ready
        </span>
      </div>

      <ul className="mt-5 space-y-3.5">
        {WHY_PARTNER.map((point) => (
          <li
            key={point}
            className="flex items-start gap-3 rounded-2xl border border-white/8 bg-white/[0.04] p-3 text-sm text-[#F5EBE4] transition hover:border-[#FB923C]/35 hover:bg-white/[0.07]"
          >
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-[#4ADE80]"
              aria-hidden="true"
            />
            <span className="leading-snug">{point}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
        <div className="flex items-center gap-2 rounded-xl border border-[#FB923C]/20 bg-[#EA580C]/10 px-3 py-2 text-xs font-semibold text-[#FDE8D7]">
          <Gauge className="h-4 w-4 shrink-0 text-[#FBBF24]" aria-hidden="true" />
          <span>Repeat-Order Ready</span>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-[#FB923C]/20 bg-[#EA580C]/10 px-3 py-2 text-xs font-semibold text-[#FDE8D7]">
          <Cpu className="h-4 w-4 shrink-0 text-[#FBBF24]" aria-hidden="true" />
          <span>Spec-Driven RFQs</span>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-[#FB923C]/20 bg-[#EA580C]/10 px-3 py-2 text-xs font-semibold text-[#FDE8D7]">
          <Truck className="h-4 w-4 shrink-0 text-[#FBBF24]" aria-hidden="true" />
          <span>B2B Dispatch Workflow</span>
        </div>
      </div>
    </div>
  </div>
</section>



     {/* Core Manufacturing Capabilities */}
      <section className="relative isolate overflow-hidden border-y border-[#E8DDD3] bg-gradient-to-b from-[#FFF7ED]/70 via-[#FBF8F5] to-[#FFEDD5]/45">
        {/* Subtle Harness Blueprint Grid & Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(234,88,12,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(234,88,12,0.045)_1px,transparent_1px)] bg-[size:40px_40px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/2 -z-10 h-72 w-72 -translate-y-1/2 rounded-full bg-[#F97316]/10 blur-3xl"
        />

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FB923C]/35 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#C2410C] shadow-2xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C]" />
                Shop-Floor Lines
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#18100C] sm:text-3xl">
                Manufacturing &amp;{' '}
                <span className="bg-gradient-to-r from-[#C2410C] via-[#EA580C] to-[#D97706] bg-clip-text text-transparent">
                  Product Capabilities
                </span>
              </h2>
              <p className="mt-2 text-sm text-[#57453A] sm:text-base">
                Core electrical product lines built for durability, clean
                routing, and dependable wholesale replenishment.
              </p>
            </div>

            <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[#E8DDD3] bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#4A3B32] shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
              4 Core Assemblies
            </span>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_CAPABILITIES.map(
              ({ icon: Icon, title, description }, idx) => (
                <div
                  key={title}
                  className="group relative overflow-hidden rounded-3xl border border-[#E8DDD3] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#EA580C]/50 hover:shadow-xl hover:shadow-[#18100C]/8"
                >
                  {/* Top Copper Accent Sweep */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#18100C] via-[#EA580C] to-[#F59E0B] transition-transform duration-300 group-hover:scale-x-100"
                  />

                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#18100C] to-[#3B1E10] text-[#FBBF24] shadow-sm ring-1 ring-[#FB923C]/20 transition duration-300 group-hover:scale-105 group-hover:from-[#EA580C] group-hover:to-[#D97706] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-[#FDBA74]/40 bg-[#FFF7ED] px-2.5 py-0.5 text-[11px] font-extrabold tracking-widest text-[#C2410C]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-bold text-[#18100C] transition group-hover:text-[#9A3412]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#57453A]">
                    {description}
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Quality Process */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#10243A]">
            Our Quality Approach
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Every production batch follows a structured inspection workflow
            before leaving the facility.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {QUALITY_STEPS.map(({ step, title, detail }) => (
            <div
              key={step}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <span className="text-xs font-extrabold tracking-widest text-[#F28C28]">
                STEP {step}
              </span>
              <h3 className="mt-2 text-base font-bold text-[#10243A]">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {detail}
              </p>
            </div>
          ))}
        </div>

        {/* Editable Demo Notice */}
        <p className="mt-8 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          <strong>Demo Notice:</strong> Replace or extend this copy with your
          verified company founding year, facility address, and official
          certifications before going live. No certifications or statistics have
          been fabricated in this build.
        </p>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#10243A] p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-bold">
              Looking for a Custom Wire Harness or Bulk Supply?
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Browse our B2B catalog or send your wiring specs for a custom
              quotation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Explore Products
            </Link>
            <Link
              href="/dealer/rfqs/new"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#F28C28] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#dc7a1b]"
            >
              Request a Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>


      
    </main>
  );
}