'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Cable,
  CheckCircle2,
  Cpu,
  Gauge,
  PlugZap,
  Ruler,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { Button, Card, Skeleton } from '@/components/ui';
import { ProductCard } from '@/components/catalog/ProductCard';
import { InquiryForm } from '@/components/layout/InquiryForm';
import { useApi } from '@/hooks/useApi';
import { IMAGES } from '@/lib/siteConfig';

const EASE = [0.22, 1, 0.36, 1];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 'some' },
  transition: { duration: 0.55, ease: EASE },
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.08,
    },
  },
  viewport: { once: true, amount: 'some' },
};

const staggerItem = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.45, ease: EASE },
};

const PROCESS = [
  {
    step: '01',
    title: 'Design & Review',
    description: 'Drawings, pin maps and specs reviewed by our technical team.',
    Icon: Ruler,
  },
  {
    step: '02',
    title: 'Cut & Strip',
    description: 'Wire cut to length, stripped and prepared to tolerance.',
    Icon: Cable,
  },
  {
    step: '03',
    title: 'Crimp & Assemble',
    description: 'Terminals crimped, connectors housed, sleeves fitted.',
    Icon: Wrench,
  },
  {
    step: '04',
    title: 'Test & Dispatch',
    description: 'Continuity and visual checks before packing.',
    Icon: ShieldCheck,
  },
];

const QA_PILLARS = [
  {
    title: 'Wire harnesses',
    description:
      'Continuity, pin mapping, connector locking, colour, insulation, length, and visual verification.',
    Icon: Cpu,
  },
  {
    title: 'LED lamps',
    description:
      'Lighting output, colour consistency, and voltage verification with full physical inspection.',
    Icon: Gauge,
  },
  {
    title: 'Horns & buzzers',
    description:
      'Acoustic sound level, electrical connection, fuse integrity, and physical inspection.',
    Icon: ShieldCheck,
  },
];

const HERO_TRUST = [
  'Custom harness manufacturing',
  '9 product categories',
  '100% QC checks before dispatch',
];

const RFQ_POINTS = [
  'Multi-step technical RFQ with drawings upload',
  'Tracked status from engineering review to quotation',
  'Server-side validated pricing and lead time',
];

const STATS = [
  { value: '9+', label: 'Product Categories' },
  { value: '12V / 24V', label: 'Automotive Systems' },
  { value: '100%', label: 'Pre-Dispatch QC' },
  { value: 'OEM', label: 'Custom Specifications' },
];

export default function Home() {
  const cats = useApi('/categories');
  const prods = useApi('/products?per_page=4&sort=newest&dir=desc');

  return (
    <main className="overflow-x-clip bg-[#F4F6F9] text-[#172B3A]">
      {/* Hero Section with Background Video & Ambient Overlays */}
      <section className="relative isolate flex min-h-[82vh] items-center overflow-hidden bg-[#0B192C] text-white">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={IMAGES.poster}
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full scale-105 object-cover opacity-35"
        >
          <source src={IMAGES.video} type="video/mp4" />
        </video>

        {/* Gradient & Subtle Blueprint Grid Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 "
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px]"
        />
        {/* Ambient Accent Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-[#F28C28]/20 blur-3xl"
        />

        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F28C28]/40 bg-[#F28C28]/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-[#FFB266] backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Automotive Electrical Manufacturing
            </span>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              Precision Engineered{' '}
              <span className="bg-gradient-to-r from-[#F28C28] to-[#FFB347] bg-clip-text text-transparent">
                Automotive Electrical
              </span>{' '}
              Solutions.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Wire harnesses, lamp socket plates, horns, connectors and crimped
              assemblies — built to exact specification for dealers,
              distributors, and OEM buyers.
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
              <Link href="/products" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="group w-full bg-[#F28C28] px-7 text-white shadow-lg shadow-[#F28C28]/25 transition hover:bg-[#dc7a1b] sm:w-auto"
                >
                  Explore Products
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/dealer/rfqs/new" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full border-white/25 bg-white/10 px-7 text-white backdrop-blur-md transition hover:border-white/50 hover:bg-white/20 sm:w-auto"
                >
                  Request Custom Harness Quote
                </Button>
              </Link>
            </div>

            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-200">
              {HERO_TRUST.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4ADE80]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Showcase Visual with Floating Glass Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
            className="relative lg:col-span-5"
          >
            <div className="relative overflow-hidden ">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {/* <img
                src={IMAGES.connector}
                alt="Wire harness with connector and terminals"
                className="aspect-[4/3] w-full rounded-xl object-cover"
              /> */}
            </div>

            {/* <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-3 sm:absolute sm:-left-6 sm:bottom-6 sm:mt-0 sm:max-w-[235px]"
            >
              <div className="rounded-xl border border-white/20 bg-[#0B192C]/85 p-3.5 text-xs shadow-xl backdrop-blur-md">
                <p className="font-bold text-white">10-pin connector</p>
                <p className="mt-0.5 text-slate-300">
                  Multi-colour wiring · spade terminals
                </p>
              </div>
            </motion.div> */}

            {/* <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 5,
                delay: 0.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="mt-3 sm:absolute sm:-right-4 sm:top-6 sm:mt-0 sm:max-w-[210px]"
            >
              <div className="rounded-xl border border-[#F28C28]/40 bg-[#0B192C]/85 p-3.5 text-xs shadow-xl backdrop-blur-md">
                <p className="font-bold text-[#FFB266]">12V / 24V systems</p>
                <p className="mt-0.5 text-slate-300">
                  Lighting · horn · signalling
                </p>
              </div>
            </motion.div> */}
          </motion.div>
        </div>
      </section>

      {/* Stats Strip */}
      <section
  aria-label="Key manufacturing metrics"
  className="relative z-10 -mt-6 px-4 sm:px-6 lg:px-8"
>
  <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_14px_34px_-12px_rgba(16,36,58,0.12)] ring-1 ring-slate-900/5">
    <div className="grid grid-cols-2 divide-y divide-slate-100 md:grid-cols-4 md:divide-x md:divide-y-0">
      {STATS.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.label}
            className="group relative flex flex-col justify-between p-5 transition-colors duration-200 hover:bg-[#F5F7FA]/80 sm:p-6 lg:px-7 lg:py-7"
          >
            {/* Subtle top accent rail */}
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 top-0 h-[3px] transition-all duration-300 ${
                index === 0
                  ? 'bg-[#F28C28]'
                  : 'bg-transparent group-hover:bg-[#245B82]'
              }`}
            />

            <div className="flex items-start justify-between gap-3">
              <p className="text-2xl font-extrabold tracking-tight text-[#10243A] tabular-nums sm:text-3xl lg:text-[2.15rem]">
                {stat.value}
              </p>

              {Icon && (
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-[#F5F7FA] text-[#245B82] transition-colors duration-200 group-hover:border-[#245B82]/30 group-hover:bg-[#10243A] group-hover:text-[#F28C28]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              )}
            </div>

            <div className="mt-2.5">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-600">
                {stat.label}
              </p>
              {stat.meta && (
                <p className="mt-1 text-xs text-slate-400">{stat.meta}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  </div>
</section>
      {/* Featured Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <motion.div
          {...fadeUp}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#F28C28]">
              Catalog
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#10243A] sm:text-3xl">
              Featured product categories
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Filter directly into core automotive electrical and harness lines.
            </p>
          </div>
          <Link
            href="/products"
            className="group inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#245B82] transition hover:text-[#F28C28]"
          >
            All categories
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 'some' }}
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {cats.loading
            ? [...Array(6)].map((_, i) => (
                <Skeleton key={i} className="h-[74px] rounded-xl" />
              ))
            : cats.data?.map((category) => (
                <motion.div key={category.id} variants={staggerItem}>
                  <Link
                    href={`/products?category=${category.slug}`}
                    className="group block"
                  >
                    <Card className="flex items-center justify-between border-slate-200/80 bg-white p-4 shadow-sm transition duration-300 group-hover:-translate-y-0.5 group-hover:border-[#F28C28] group-hover:shadow-md">
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#10243A]/5 text-[#245B82] transition duration-300 group-hover:bg-[#10243A] group-hover:text-[#F28C28]">
                          <PlugZap className="h-5 w-5" />
                        </span>
                        <span className="font-bold text-[#10243A]">
                          {category.name}
                        </span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-300 transition duration-300 group-hover:translate-x-1 group-hover:text-[#F28C28]" />
                    </Card>
                  </Link>
                </motion.div>
              ))}
        </motion.div>
      </section>

      {/* Latest Components */}
      <section className="border-y border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeUp}
            className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#F28C28]">
                New Arrivals
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#10243A] sm:text-3xl">
                Latest components
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Recently added SKUs from our manufacturing catalog.
              </p>
            </div>
            <Link
              href="/products"
              className="group inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#245B82] transition hover:text-[#F28C28]"
            >
              View all products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, amount: 'some' }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {prods.loading
              ? [...Array(4)].map((_, i) => (
                  <Skeleton key={i} className="h-72 rounded-xl" />
                ))
              : prods.data?.map((product) => (
                  <motion.div
                    key={product.id}
                    variants={staggerItem}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ProductCard p={product} />
                  </motion.div>
                ))}
          </motion.div>
        </div>
      </section>

      {/* Custom Harness Section */}
<section className="relative isolate mx-auto w-full px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
  {/* Subtle ambient glow */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-x-6 top-8 -z-10 h-72 rounded-full bg-gradient-to-r from-[#245B82]/10 via-[#F28C28]/10 to-[#10243A]/10 blur-3xl"
  />

  <motion.div
    {...fadeUp}
    className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-2xl shadow-slate-900/5"
  >
    <div className="grid grid-cols-1 lg:grid-cols-12">
      {/* Left: Editorial Copy & RFQ Highlights */}
      <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7 lg:p-14">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#F28C28]/25 bg-[#F28C28]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#C96A0E]">
          <span className="h-2 w-2 rounded-full bg-[#F28C28]" />
          Built To Spec
        </div>

        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#10243A] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
          Custom wire harness{' '}
          <span className="bg-gradient-to-r from-[#10243A] via-[#245B82] to-[#F28C28] bg-clip-text text-transparent">
            manufacturing
          </span>
        </h2>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Send us your wiring diagram, pin map, or physical sample. Our RFQ
          builder captures wire gauge, colours, connectors, terminals, sleeving,
          and quantities so quotations are fast and accurate.
        </p>

        <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {RFQ_POINTS.map((point, idx) => (
            <motion.li
              key={point}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: idx * 0.08, ease: EASE }}
              className={`flex items-start gap-3 rounded-2xl border border-slate-100 bg-[#F8FAFC] p-3.5 text-sm font-medium text-slate-700 ${
                idx === RFQ_POINTS.length - 1 ? 'sm:col-span-2' : ''
              }`}
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
              <span>{point}</span>
            </motion.li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link href="/dealer/rfqs/new" className="w-full sm:w-auto">
            <Button
              size="lg"
              className="group w-full bg-[#10243A] px-7 text-white shadow-lg shadow-[#10243A]/20 transition hover:bg-[#245B82] sm:w-auto"
            >
              Start an RFQ
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <span className="text-center text-xs font-medium text-slate-500 sm:text-left">
            CAD, pinouts, or sample photos accepted
          </span>
        </div>
      </div>

      {/* Right: Layered Engineering Showcase (No Video) */}
      <div className="relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-[#0B192C] p-6 text-white sm:p-10 lg:col-span-5 lg:min-h-full">
        {/* Background Photo + Blueprint Overlay */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={IMAGES.connector}
          alt="Custom automotive wire harness connectors and terminals"
          className="absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-700 hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B192C] via-[#0B192C]/65 to-[#10243A]/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:28px_28px] opacity-40"
        />

        {/* Top Badge */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-100 backdrop-blur-md">
            RFQ Spec Matrix
          </span>
          <span className="rounded-full bg-[#F28C28]/20 px-2.5 py-1 text-[11px] font-semibold text-[#FFB266]">
            OEM Ready
          </span>
        </div>

        {/* Bottom Spec Cards */}
        <div className="relative z-10 mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
          <div className="rounded-2xl border border-white/15 bg-[#0B192C]/75 p-4 backdrop-blur-md">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FFB266]">
              Conductors &amp; Gauge
            </p>
            <p className="mt-1 text-sm font-bold text-white">
              Multi-core copper · colour-coded circuits
            </p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-[#0B192C]/75 p-4 backdrop-blur-md">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FFB266]">
              Terminations
            </p>
            <p className="mt-1 text-sm font-bold text-white">
              Sealed housings · precision crimp terminals
            </p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-[#0B192C]/75 p-4 backdrop-blur-md">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FFB266]">
              Protection
            </p>
            <p className="mt-1 text-sm font-bold text-white">
              Abrasion sleeves · heat-shrink &amp; loom tape
            </p>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
</section>


      {/* Manufacturing Process with Background Image Overlay */}
      <section className="relative isolate overflow-hidden bg-[#0B192C] py-16 text-white lg:py-20">
        {/* Background Picture */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={IMAGES.connector}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0B192C]/95 via-[#10243A]/90 to-[#0B192C]/95"
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#F28C28]">
              Workflow
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Manufacturing process
            </h2>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">
              Every assembly follows a standardized four-stage production and
              inspection workflow.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, amount: 'some' }}
            className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {PROCESS.map(({ step, title, description, Icon }) => (
              <motion.div
                key={step}
                variants={staggerItem}
                whileHover={{ y: -5 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-md transition hover:border-[#F28C28]/60 hover:bg-white/10"
              >
                <span className="absolute right-4 top-3 text-4xl font-black text-white/5 transition group-hover:text-[#F28C28]/15">
                  {step}
                </span>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F28C28]/15 text-[#F28C28] transition group-hover:bg-[#F28C28] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#FFB266]">
                  Step {step}
                </p>
                <h3 className="mt-1 text-lg font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Quality Assurance */}
<section className="relative isolate overflow-hidden bg-[#F8FAFC] py-16 lg:py-24">
  {/* Subtle Blueprint Grid Background */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(16,36,58,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,36,58,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"
  />
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -left-24 top-12 -z-10 h-72 w-72 rounded-full bg-[#245B82]/10 blur-3xl"
  />
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -right-24 bottom-8 -z-10 h-72 w-72 rounded-full bg-[#F28C28]/10 blur-3xl"
  />

  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    {/* Header Row */}
    <motion.div
      {...fadeUp}
      className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
    >
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#245B82]/20 bg-[#245B82]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#245B82]">
          <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
          Reliability &amp; Compliance
        </div>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#10243A] sm:text-4xl">
          Quality assurance &amp;{' '}
          <span className="bg-gradient-to-r from-[#245B82] to-[#F28C28] bg-clip-text text-transparent">
            testing
          </span>
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          Dedicated inspection checkpoints across every product line before
          packing—ensuring zero-defect performance in the field.
        </p>
      </div>

      {/* Summary Badge */}
      <div className="flex w-fit items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16A34A]/10 text-[#16A34A]">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-extrabold text-[#10243A]">
            100% Tested
          </p>
          <p className="text-xs text-slate-500">Before final dispatch</p>
        </div>
      </div>
    </motion.div>

    {/* QA Pillar Cards */}
    <motion.div
      variants={staggerContainer}
      initial="initial"
      whileInView="whileInView"
      viewport={{ once: true, amount: 'some' }}
      className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
    >
      {QA_PILLARS.map(({ title, description, Icon }, idx) => (
        <motion.div
          key={title}
          variants={staggerItem}
          whileHover={{ y: -6 }}
          transition={{ duration: 0.25, ease: EASE }}
          className="h-full"
        >
          <Card className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:border-[#245B82]/40 hover:shadow-xl hover:shadow-slate-900/5 sm:p-7">
            {/* Animated Top Accent Line */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#245B82] via-[#F28C28] to-[#FFB347] transition-transform duration-300 group-hover:scale-x-100"
            />

            {/* Top Icon + Checkpoint Number */}
            <div className="mb-5 flex items-center justify-between">
              <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-[#10243A] to-[#245B82] text-white shadow-md shadow-[#10243A]/15 transition-transform duration-300 group-hover:scale-105">
                <Icon className="h-6 w-6" />
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-500 transition-colors group-hover:bg-[#F28C28]/10 group-hover:text-[#C96A0E]">
                QC-0{idx + 1}
              </span>
            </div>

            <h3 className="text-xl font-bold text-[#10243A]">{title}</h3>
            <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
              {description}
            </p>

            {/* Footer Status Bar */}
            <div className="mt-6 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs font-semibold text-[#16A34A]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Batch inspected &amp; logged</span>
            </div>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  </div>
</section>

      {/* Partnership Banner */}
<section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
  <motion.div
    {...fadeUp}
    className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#D96B16] via-[#F28C28] to-[#F5A623] p-8 text-white shadow-2xl shadow-[#F28C28]/25 sm:p-12 lg:p-14"
  >
    {/* Background Photo & Subtle Grid Overlay */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      src={IMAGES.connector}
      alt=""
      aria-hidden="true"
      className="absolute inset-0 -z-20 h-full w-full object-cover opacity-15 mix-blend-multiply"
    />
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:36px_36px]"
    />
    {/* Ambient Corner Glows */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full bg-white/20 blur-3xl"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-20 -left-16 -z-10 h-64 w-64 rounded-full bg-[#10243A]/20 blur-3xl"
    />

    <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
      {/* Left: Copy + Perk Pills */}
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5" />
          Dealer &amp; Wholesale Program
        </span>

        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Become a dealer or wholesale partner
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-white/95 sm:text-base">
          Unlock tiered pricing, streamlined online ordering, and real-time RFQ
          tracking built for growing automotive electrical businesses.
        </p>

        <ul className="mt-6 flex flex-wrap gap-2.5 text-xs font-semibold text-white">
          {[
            'Tiered wholesale pricing',
            'Priority RFQ turnaround',
            'Online order tracking',
          ].map((perk) => (
            <li
              key={perk}
              className="flex items-center gap-1.5 rounded-full border border-white/25 bg-[#10243A]/20 px-3 py-1.5 backdrop-blur-sm"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-white" />
              <span>{perk}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Right: Responsive CTA Buttons */}
      <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col">
        <Link href="/contact" className="w-full sm:w-auto lg:w-full">
          <Button
            variant="secondary"
            size="lg"
            className="group w-full bg-[#10243A] px-8 text-white shadow-xl shadow-[#10243A]/30 transition hover:bg-[#1a3959]"
          >
            Talk to sales
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
        <Link href="/dealer/rfqs/new" className="w-full sm:w-auto lg:w-full">
          <Button
            variant="outline"
            size="lg"
            className="w-full border-white/40 bg-white/10 px-8 text-white backdrop-blur-sm transition hover:border-white hover:bg-white/20"
          >
            Request a quote
          </Button>
        </Link>
      </div>
    </div>
  </motion.div>
</section>


      {/* Inquiry Form */}
<section className="relative isolate overflow-hidden bg-[#F8FAFC] py-16 lg:py-24">
  {/* Subtle Blueprint Grid & Ambient Glows */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(16,36,58,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,36,58,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"
  />
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -left-24 top-1/2 -z-10 h-72 w-72 -translate-y-1/2 rounded-full bg-[#245B82]/10 blur-3xl"
  />
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -right-24 top-1/4 -z-10 h-72 w-72 rounded-full bg-[#F28C28]/10 blur-3xl"
  />

  <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
    {/* Header */}
    <motion.div {...fadeUp} className="mb-10 text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-[#F28C28]/25 bg-[#F28C28]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#C96A0E]">
        <span className="h-2 w-2 rounded-full bg-[#F28C28]" />
        Get in Touch
      </span>

      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#10243A] sm:text-4xl">
        Send an{' '}
        <span className="bg-gradient-to-r from-[#10243A] via-[#245B82] to-[#F28C28] bg-clip-text text-transparent">
          inquiry
        </span>
      </h2>

      <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
        Share your requirements, part numbers, or custom harness specs and our
        technical team will get back to you promptly.
      </p>

      {/* Quick Reassurance Strip */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs font-semibold text-slate-600 sm:text-sm">
        {[
          'Fast response time',
          'Technical & OEM support',
          'Bulk & dealer pricing',
        ].map((item) => (
          <span key={item} className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A]" />
            {item}
          </span>
        ))}
      </div>
    </motion.div>

    {/* Elevated Form Card */}
    <motion.div
      {...fadeUp}
      className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-2xl shadow-slate-900/5 sm:p-10"
    >
      {/* Top Accent Bar */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#10243A] via-[#245B82] to-[#F28C28]"
      />
      <InquiryForm />
    </motion.div>
  </div>
</section>

    </main>
  );
}