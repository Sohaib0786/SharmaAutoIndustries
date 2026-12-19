import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Factory,
  Film,
  Layers,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { Card } from '@/components/ui';
import { IMAGES } from '@/lib/siteConfig';

const GALLERY = [
  {
    src: IMAGES.lamp,
    alt: 'Lamp socket plate harness',
    tag: 'Lighting & Sockets',
    detail: 'Multi-bulb socket plates with pre-routed leads.',
  },
  {
    src: IMAGES.cable,
    alt: 'Insulated cable assembly with crimped terminals',
    tag: 'Harness Looms',
    detail: 'Color-coded conductors with sleeved terminal ends.',
  },
  {
    src: IMAGES.horns,
    alt: 'Twin-disc horn set with harness',
    tag: 'Acoustic Hardware',
    detail: 'Matched horn pair with fused wiring connections.',
  },
  {
    src: IMAGES.buzzer,
    alt: 'Buzzer / alarm siren unit',
    tag: 'Signal & Alerts',
    detail: 'Compact warning unit with flying leads and fuse block.',
  },
];

const PROCESS_STAGES = [
  {
    step: '01',
    icon: Cpu,
    title: 'Cutting & Stripping',
    desc: 'Automated length control and clean insulation stripping aligned to BOM tolerances.',
  },
  {
    step: '02',
    icon: Wrench,
    title: 'Crimping & Terminations',
    desc: 'Controlled terminal crimping, connector seating, and strain-relief checks.',
  },
  {
    step: '03',
    icon: Layers,
    title: 'Sleeving & Routing',
    desc: 'Protective tubing, bundling, and pin-mapping across multi-branch harnesses.',
  },
  {
    step: '04',
    icon: ShieldCheck,
    title: 'QC & Dispatch Prep',
    desc: 'Continuity, lighting, sound, and visual verification before carton packing.',
  },
];

export const metadata = {
  title: 'Manufacturing – Sharma Auto Industries',
  description:
    'Explore Sharma Auto Industries wire cutting, crimping, connector assembly, sleeving, and quality inspection workflows.',
};

export default function Manufacturing() {
  return (
    <main className="bg-[#F5F7FA] text-[#172B3A]">
      {/* Hero Header */}
      <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#0B192C] text-white">
  {/* Subtle Background Photo & Gradient Overlays */}
  {/* eslint-disable-next-line @next/next/no-img-element */}
  <img
    src={IMAGES.connector}
    alt=""
    aria-hidden="true"
    className="absolute inset-0 -z-20 h-full w-full object-cover opacity-20"
  />
  <div
    aria-hidden="true"
    className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B192C]/95 via-[#10243A]/85 to-[#0B192C]/70"
  />
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:44px_44px]"
  />
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-[#F28C28]/15 blur-3xl"
  />

  <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
    <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
      {/* Left: Eyebrow, Heading & Description */}
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#F28C28]/35 bg-[#F28C28]/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FFB266] backdrop-blur-sm">
          <Factory className="h-3.5 w-3.5" />
          Shop-Floor Operations
        </span>

        <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
          Manufacturing &amp;{' '}
          <span className="bg-gradient-to-r from-[#F28C28] to-[#FFB347] bg-clip-text text-transparent">
            Assembly
          </span>
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          From wire cutting and crimping to connector assembly, sleeving, and
          final testing—explore our core production capabilities and component
          assemblies.
        </p>

        {/* Capability Pills */}
        <ul className="mt-7 flex flex-wrap gap-2.5 text-xs font-semibold text-slate-200">
          {[
            'Wire Cut & Strip',
            'Precision Crimping',
            'Connector Housing',
            'Continuity Testing',
          ].map((item) => (
            <li
              key={item}
              className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 backdrop-blur-sm"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Right: Compact Production Snapshot Card */}
      <div className="grid w-full shrink-0 grid-cols-2 gap-3 sm:max-w-md lg:w-80">
        <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-md">
          <p className="text-2xl font-extrabold text-white">4-Stage</p>
          <p className="mt-0.5 text-xs font-medium text-slate-300">
            Production Flow
          </p>
        </div>
        <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-md">
          <p className="text-2xl font-extrabold text-[#FFB266]">100%</p>
          <p className="mt-0.5 text-xs font-medium text-slate-300">
            QC Inspected
          </p>
        </div>
      </div>
    </div>
  </div>
</section>


      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Shop-Floor Video Showcase */}
        <section aria-labelledby="floor-video-heading">
          <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#245B82]">
                <Film className="h-3.5 w-3.5" />
                Line Walkthrough
              </p>
              <h2
                id="floor-video-heading"
                className="mt-1 text-2xl font-bold tracking-tight text-[#10243A]"
              >
                Automated Wire &amp; Harness Line Preview
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
              Muted autoplay-safe playback
            </span>
          </div>

          <Card className="">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-slate-950">
              <video
                className="h-full w-full object-cover"
                controls
                muted
                playsInline
                preload="metadata"
                poster={IMAGES.poster}
              >
                <source src={IMAGES.video} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </Card>
        </section>

        {/* Process Stages */}
        <section aria-labelledby="process-heading">
          <div className="max-w-2xl">
            <h2
              id="process-heading"
              className="text-2xl font-bold tracking-tight text-[#10243A]"
            >
              Production Workflow
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
              Structured stages designed for repeatable tolerances and traceable
              batch output.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STAGES.map(({ step, icon: Icon, title, desc }) => (
              <Card
                key={step}
                className="border-slate-200 bg-white p-5 shadow-xs transition hover:border-[#245B82]/40"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#10243A] text-[#F28C28]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-extrabold tracking-widest text-slate-400">
                    {step}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-[#10243A]">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {desc}
                </p>
              </Card>
            ))}
          </div>
        </section>

        {/* Component Gallery */}
        <section aria-labelledby="gallery-heading">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2
                id="gallery-heading"
                className="text-2xl font-bold tracking-tight text-[#10243A]"
              >
                Assembled Component Gallery
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Representative assemblies produced across our lighting, wiring,
                and signaling lines.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#245B82] transition hover:text-[#F28C28]"
            >
              Browse full catalog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY.map(({ src, alt, tag, detail }) => (
              <Card
                key={alt}
                className="group overflow-hidden border-slate-200 bg-white p-0 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="aspect-square w-full overflow-hidden bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <span className="inline-block rounded-md bg-[#F5F7FA] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#245B82]">
                    {tag}
                  </span>
                  <h3 className="mt-2 text-sm font-bold text-[#10243A]">
                    {alt}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {detail}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Bottom RFQ CTA */}
        <section className="flex flex-col items-start justify-between gap-4 rounded-xl bg-[#10243A] p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-bold">
              Need Custom Harness Lengths or Connector Specs?
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Submit your pinout, wire gauge, and batch quantity for a tailored
              manufacturing quote.
            </p>
          </div>
          <Link
            href="/dealer/rfqs/new"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#F28C28] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#dc7a1b]"
          >
            Request Custom RFQ
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </main>
  );
}