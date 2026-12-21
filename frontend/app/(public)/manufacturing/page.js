'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Factory,
  Layers,
  ShieldCheck,
  Sparkles,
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
    metric: '±0.5 mm length tolerance',
    checkpoints: [
      'Laser/encoder length calibration',
      'Nick-free conductor stripping',
      'Gauge & insulation color audit',
    ],
    image: IMAGES.cable,
  },
  {
    step: '02',
    icon: Wrench,
    title: 'Crimping & Terminations',
    desc: 'Controlled terminal crimping, connector seating, and strain-relief checks.',
    metric: 'Pull-force verified',
    checkpoints: [
      'Crimp height & bell-mouth inspection',
      'Secondary lock connector seating',
      'Terminal oxidation prevention',
    ],
    image: IMAGES.connector,
  },
  {
    step: '03',
    icon: Layers,
    title: 'Sleeving & Routing',
    desc: 'Protective tubing, bundling, and pin-mapping across multi-branch harnesses.',
    metric: 'Pinout mapped 1:1',
    checkpoints: [
      'Abrasion-resistant loom & tubing',
      'Branch breakouts & tape anchoring',
      'Circuit & label traceability',
    ],
    image: IMAGES.lamp,
  },
  {
    step: '04',
    icon: ShieldCheck,
    title: 'QC & Dispatch Prep',
    desc: 'Continuity, lighting, sound, and visual verification before carton packing.',
    metric: '100% batch sign-off',
    checkpoints: [
      'Electrical continuity & polarity test',
      'Acoustic & voltage spot checks',
      'Moisture-safe carton sealing',
    ],
    image: IMAGES.horns,
  },
];

export default function Manufacturing() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const activeStage = PROCESS_STAGES[activeStageIdx];
  const ActiveIcon = activeStage.icon;

  return (
    <main className="overflow-x-clip bg-[#F4F6F9] text-[#172B3A]">
      {/* Hero Header */}
      <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#0B192C] text-white">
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
                From wire cutting and crimping to connector assembly, sleeving,
                and final testing—explore our core production capabilities and
                component assemblies.
              </p>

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
        <div className='mt-5 md:mt-10 lg:mt-24'></div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:space-y-20 lg:px-8 lg:py-20">
        {/* Creative Replacement for Video: Interactive Shop-Floor Stage Inspector */}
        <section aria-labelledby="inspector-heading">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#245B82]/20 bg-[#245B82]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#245B82]">
                <Sparkles className="h-3.5 w-3.5 text-[#F28C28]" />
                Interactive Line Blueprint
              </span>
              <h2
                id="inspector-heading"
                className="mt-3 text-2xl font-extrabold tracking-tight text-[#10243A] sm:text-3xl"
              >
                Inspect Every{' '}
                <span className="bg-gradient-to-r from-[#245B82] to-[#F28C28] bg-clip-text text-transparent">
                  Assembly Station
                </span>
              </h2>
            </div>
            <p className="text-xs font-semibold text-slate-500 sm:text-sm">
              Select a station to view tolerances &amp; verification gates
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-2xl shadow-slate-900/5">
            <div className="h-1 w-full bg-gradient-to-r from-[#10243A] via-[#245B82] to-[#F28C28]" />

            {/* Station Selector Tabs */}
            <div
              role="tablist"
              aria-label="Manufacturing stations"
              className="grid grid-cols-2 border-b border-slate-200 bg-[#F8FAFC] lg:grid-cols-4"
            >
              {PROCESS_STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                const isSelected = idx === activeStageIdx;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveStageIdx(idx)}
                    className={`group flex items-center gap-3 border-b-2 px-4 py-4 text-left transition sm:px-6 ${
                      isSelected
                        ? 'border-[#F28C28] bg-white text-[#10243A]'
                        : 'border-transparent text-slate-600 hover:bg-white/70 hover:text-[#10243A]'
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold transition ${
                        isSelected
                          ? 'bg-[#10243A] text-[#F28C28] shadow-sm'
                          : 'bg-slate-200/70 text-slate-600 group-hover:bg-[#10243A]/10'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-widest text-[#F28C28]">
                        Station {stage.step}
                      </span>
                      <span className="block truncate text-sm font-bold">
                        {stage.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Station Stage Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7 lg:p-12">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10243A] px-3 py-1 text-xs font-bold text-white">
                      <ActiveIcon className="h-3.5 w-3.5 text-[#F28C28]" />
                      Step {activeStage.step}
                    </span>
                    <span className="rounded-full border border-[#16A34A]/25 bg-[#16A34A]/10 px-3 py-1 text-xs font-bold text-[#15803D]">
                      {activeStage.metric}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-[#10243A] sm:text-3xl">
                    {activeStage.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                    {activeStage.desc}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {activeStage.checkpoints.map((point) => (
                      <li
                        key={point}
                        className="rounded-2xl border border-slate-100 bg-[#F8FAFC] p-3.5 text-xs font-semibold leading-snug text-slate-700"
                      >
                        <CheckCircle2 className="mb-2 h-4 w-4 text-[#16A34A]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
                  <div className="flex items-center gap-2">
                    {PROCESS_STAGES.map((s, idx) => (
                      <button
                        key={s.step}
                        type="button"
                        aria-label={`View station ${s.step}`}
                        onClick={() => setActiveStageIdx(idx)}
                        className={`h-2.5 rounded-full transition-all ${
                          idx === activeStageIdx
                            ? 'w-8 bg-[#F28C28]'
                            : 'w-2.5 bg-slate-200 hover:bg-slate-300'
                        }`}
                      />
                    ))}
                  </div>

                  <Link
                    href="/dealer/rfqs/new"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#245B82] transition hover:text-[#F28C28]"
                  >
                    Request specs for this stage
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Right Visual Panel */}
              <div className="relative min-h-[260px] overflow-hidden bg-[#0B192C] lg:col-span-5 lg:min-h-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeStage.image}
                  alt={activeStage.title}
                  className="h-full w-full object-cover opacity-80 transition duration-500"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B192C] via-[#0B192C]/30 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#FFB266]">
                    Active Verification Gate
                  </p>
                  <p className="mt-1 text-lg font-extrabold">
                    {activeStage.metric}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Stages */}
        <section aria-labelledby="process-heading">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#F28C28]">
              End-to-End Flow
            </p>
            <h2
              id="process-heading"
              className="mt-1 text-2xl font-extrabold tracking-tight text-[#10243A] sm:text-3xl"
            >
              Production Workflow
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
              Structured stages designed for repeatable tolerances and traceable
              batch output.
            </p>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STAGES.map(({ step, icon: Icon, title, desc }, idx) => (
              <Card
                key={step}
                onClick={() => setActiveStageIdx(idx)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#245B82]/40 hover:shadow-xl hover:shadow-slate-900/5"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#10243A] via-[#245B82] to-[#F28C28] transition-transform duration-300 group-hover:scale-x-100"
                />
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#10243A] to-[#245B82] text-[#F28C28] shadow-sm transition group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-extrabold tracking-widest text-slate-500 transition group-hover:bg-[#F28C28]/15 group-hover:text-[#C96A0E]">
                    {step}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-bold text-[#10243A]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {desc}
                </p>
              </Card>
            ))}
          </div>
        </section>

        {/* Component Gallery */}
        <section aria-labelledby="gallery-heading">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#F28C28]">
                Hardware Output
              </p>
              <h2
                id="gallery-heading"
                className="mt-1 text-2xl font-extrabold tracking-tight text-[#10243A] sm:text-3xl"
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
              className="group inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#245B82] transition hover:text-[#F28C28]"
            >
              Browse full catalog
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY.map(({ src, alt, tag, detail }) => (
              <Card
                key={alt}
                className="group overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-0 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#F28C28]/50 hover:shadow-xl hover:shadow-slate-900/5"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B192C]/45 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </div>
                <div className="p-5">
                  <span className="inline-block rounded-full bg-[#245B82]/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#245B82]">
                    {tag}
                  </span>
                  <h3 className="mt-2.5 text-sm font-bold text-[#10243A]">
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
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-r from-[#0B192C] via-[#10243A] to-[#1D3F60] p-8 text-white shadow-2xl shadow-[#10243A]/20 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full bg-[#F28C28]/20 blur-3xl"
          />
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#FFB266]">
                Custom Engineering
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Need Custom Harness Lengths or Connector Specs?
              </h2>
              <p className="mt-1.5 text-sm text-slate-300 sm:text-base">
                Submit your pinout, wire gauge, and batch quantity for a
                tailored manufacturing quote.
              </p>
            </div>
            <Link
              href="/dealer/rfqs/new"
              className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#E67E22] to-[#F28C28] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#F28C28]/25 transition hover:brightness-105"
            >
              Request Custom RFQ
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}