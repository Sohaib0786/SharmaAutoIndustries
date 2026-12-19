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
      <section className="border-b border-white/10 bg-[#10243A] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#F28C28]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              About Sharma Auto Industries
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Precision-Built Automotive Electrical Components &amp; Wire Harnesses
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Sharma Auto Industries supplies dependable electrical assemblies,
              custom wire harnesses, lamp components, and acoustic signaling
              products to automotive dealers, fleet workshops, and wholesale
              buyers across India.
            </p>
          </div>
        </div>
      </section>

      {/* Overview & Partner Highlights */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="text-2xl font-bold tracking-tight text-[#10243A]">
              Who We Are
            </h2>
            <p className="text-sm leading-7 text-slate-600 sm:text-base">
              Built around practical engineering and disciplined shop-floor
              execution, Sharma Auto Industries focuses on the electrical
              backbone of everyday vehicles. From multi-pin crimped wire
              harnesses and insulated cable looms to lamp socket plates, LED
              signal lamps, and horn assemblies with fuse blocks, every SKU is
              designed for consistent fitment and repeat wholesale supply.
            </p>
            <p className="text-sm leading-7 text-slate-600 sm:text-base">
              Our platform combines a searchable B2B component catalog with a
              structured custom harness RFQ workflow and internal batch
              tracking—helping distributors and OEM buyers order accurately,
              review specifications faster, and stay informed from production to
              dispatch.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#10243A]">
              Why Wholesale Buyers Work With Us
            </h2>
            <ul className="mt-4 space-y-3">
              {WHY_PARTNER.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <Gauge className="h-4 w-4 text-[#245B82]" aria-hidden="true" />
                Repeat-Order Ready
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <Cpu className="h-4 w-4 text-[#245B82]" aria-hidden="true" />
                Spec-Driven RFQs
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <Truck className="h-4 w-4 text-[#245B82]" aria-hidden="true" />
                B2B Dispatch Workflow
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Manufacturing Capabilities */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-[#10243A]">
              Manufacturing &amp; Product Capabilities
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Core electrical product lines built for durability, clean routing,
              and dependable wholesale replenishment.
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_CAPABILITIES.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-6 transition hover:border-[#245B82]/40 hover:bg-white hover:shadow-sm"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#10243A] text-[#F28C28]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-bold text-[#10243A]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {description}
                </p>
              </div>
            ))}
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