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
  Wrench,
} from 'lucide-react';
import { Button, Card, Skeleton } from '@/components/ui';
import { ProductCard } from '@/components/catalog/ProductCard';
import { InquiryForm } from '@/components/layout/InquiryForm';
import { useApi } from '@/hooks/useApi';
import { IMAGES } from '@/lib/siteConfig';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 'some' },
  transition: { duration: 0.45, ease: 'easeOut' },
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
      'Continuity, pin mapping, connector locking, colour, insulation, length, visual.',
    Icon: Cpu,
  },
  {
    title: 'LED lamps',
    description:
      'Lighting, colour and voltage verification with physical inspection.',
    Icon: Gauge,
  },
  {
    title: 'Horns & buzzers',
    description:
      'Sound, electrical connection, fuse and physical inspection.',
    Icon: ShieldCheck,
  },
];

const HERO_TRUST = [
  'Custom harness manufacturing',
  '9 product categories',
  'QC checks before dispatch',
];

const RFQ_POINTS = [
  'Multi-step technical RFQ with drawings upload',
  'Tracked status from review to quotation',
  'Server-side validated pricing and lead time',
];

export default function Home() {
  const cats = useApi('/categories');
  const prods = useApi('/products?per_page=4&sort=newest&dir=desc');

  return (
    <main className="bg-[#F5F7FA] text-[#172B3A]">
      {/* Hero Section */}
      <section className="tech-lines relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:py-24 lg:px-8">
          <motion.div {...fadeUp} className="lg:col-span-7">
            <span className="inline-flex items-center rounded-full bg-[#245B82]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#245B82]">
              Automotive electrical manufacturing
            </span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#10243A] sm:text-4xl lg:text-5xl">
              Precision Engineered{' '}
              <span className="text-[#F28C28]">Automotive Electrical</span>{' '}
              Solutions.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Wire harnesses, lamp socket plates, horns, connectors and crimped
              assemblies – built to your specification for dealers and OEM
              buyers.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/products" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full bg-[#F28C28] text-white hover:bg-[#dc7a1b] sm:w-auto"
                >
                  Explore Products
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/dealer/rfqs/new" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full border-[#10243A]/20 text-[#10243A] hover:bg-slate-50 sm:w-auto"
                >
                  Request Custom Harness Quote
                </Button>
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-sm font-semibold text-slate-600">
              {HERO_TRUST.map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...fadeUp} className="relative lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={IMAGES.connector}
                alt="Wire harness with connector and terminals"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <Card className="mt-3 flex flex-col gap-2 border-slate-200 p-3 text-xs sm:absolute sm:-left-5 sm:bottom-6 sm:mt-0 sm:max-w-[230px] sm:shadow-md">
              <p className="font-bold text-[#10243A]">10-pin connector</p>
              <p className="text-slate-600">
                Multi-colour wiring · spade terminals
              </p>
            </Card>

            <Card className="mt-3 flex flex-col gap-2 border-slate-200 p-3 text-xs sm:absolute sm:-right-4 sm:top-6 sm:mt-0 sm:max-w-[210px] sm:shadow-md">
              <p className="font-bold text-[#10243A]">12V systems</p>
              <p className="text-slate-600">
                Lighting · horn · signalling
              </p>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#10243A]">
              Featured product categories
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Filter directly into core electrical and harness lines.
            </p>
          </div>
          <Link
            href="/products"
            className="shrink-0 text-sm font-semibold text-[#245B82] hover:text-[#F28C28]"
          >
            All categories →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cats.loading
            ? [...Array(6)].map((_, i) => (
                <Skeleton key={i} className="h-16 rounded-xl" />
              ))
            : cats.data?.map((category) => (
                <Link
                  key={category.id}
                  href={`/products?category=${category.slug}`}
                  className="group"
                >
                  <Card className="flex items-center gap-3 border-slate-200 bg-white p-4 transition group-hover:border-[#F28C28] group-hover:shadow-sm">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#10243A]/5 text-[#245B82] transition group-hover:bg-[#10243A] group-hover:text-[#F28C28]">
                      <PlugZap className="h-5 w-5" />
                    </span>
                    <span className="font-semibold text-[#10243A]">
                      {category.name}
                    </span>
                  </Card>
                </Link>
              ))}
        </div>
      </section>

      {/* Latest Components */}
      <section className="border-y border-slate-200 bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#10243A]">
                Latest components
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Recently added SKUs from our catalog.
              </p>
            </div>
            <Link
              href="/products"
              className="shrink-0 text-sm font-semibold text-[#245B82] hover:text-[#F28C28]"
            >
              View all →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {prods.loading
              ? [...Array(4)].map((_, i) => (
                  <Skeleton key={i} className="h-72 rounded-xl" />
                ))
              : prods.data?.map((product) => (
                  <ProductCard key={product.id} p={product} />
                ))}
          </div>
        </div>
      </section>

      {/* Custom Harness Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-16 lg:px-8">
        <motion.div {...fadeUp} className="lg:col-span-6">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#10243A] sm:text-3xl">
            Custom wire harness manufacturing
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Send us your wiring diagram, pin map or sample. Our RFQ builder
            captures wire gauge, colours, connectors, terminals, sleeving and
            quantities so quotations are fast and accurate.
          </p>
          <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
            {RFQ_POINTS.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <Link href="/dealer/rfqs/new" className="mt-6 inline-block">
            <Button className="bg-[#10243A] text-white hover:bg-[#245B82]">
              Start an RFQ
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </motion.div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#10243A] p-2 shadow-md">
            <video
              className="aspect-video w-full rounded-xl object-cover"
              controls
              muted
              playsInline
              preload="metadata"
              poster={IMAGES.poster}
            >
              <source src={IMAGES.video} type="video/mp4" />
              Your browser does not support video.
            </video>
          </div>
        </div>
      </section>

      {/* Manufacturing Process */}
      <section className="bg-[#10243A] py-14 text-white lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold tracking-tight">
            Manufacturing process
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map(({ step, title, description, Icon }) => (
              <div
                key={step}
                className="rounded-xl border border-white/10 bg-white/5 p-5 transition hover:border-[#F28C28]/50"
              >
                <Icon className="mb-3 h-6 w-6 text-[#F28C28]" />
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Step {step}
                </p>
                <h3 className="mt-1 font-bold text-white">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16 lg:px-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-[#10243A]">
          Quality assurance &amp; testing
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {QA_PILLARS.map(({ title, description, Icon }) => (
            <Card key={title} className="border-slate-200 bg-white p-5">
              <Icon className="mb-2.5 h-6 w-6 text-[#245B82]" />
              <h3 className="font-bold text-[#10243A]">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* Partnership Banner */}
      <section className="bg-[#F28C28] py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">
              Become a dealer or wholesale partner
            </h2>
            <p className="mt-1 text-sm text-white/95 sm:text-base">
              Get tiered pricing, online ordering and RFQ tracking.
            </p>
          </div>
          <Link href="/contact" className="shrink-0">
            <Button
              variant="secondary"
              size="lg"
              className="bg-[#10243A] text-white hover:bg-[#1a3959]"
            >
              Talk to sales
            </Button>
          </Link>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-16">
        {/* <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-[#10243A]">
          Send an inquiry
        </h2> */}
        <InquiryForm />
      </section>
    </main>
  );
}