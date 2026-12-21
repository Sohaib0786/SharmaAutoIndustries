import Link from 'next/link';
import {
  ArrowRight,
  Clock,
  FileSpreadsheet,
  FileText,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {   Zap, Cable, Factory } from "lucide-react";
import { InquiryForm } from '@/components/layout/InquiryForm';
import { SITE } from '@/lib/siteConfig';

export const metadata = {
  title: 'Contact Us – Sharma Auto Industries',
  description:
    'Get in touch with Sharma Auto Industries for wholesale orders, custom wire-harness RFQs, dealer onboarding, and technical inquiries.',
  keywords: [
    'Contact Sharma Auto Industries',
    'wholesale auto electrical inquiry',
    'custom wire harness RFQ',
    'dealer onboarding',
    'automotive components sales desk',
  ],
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Us – Sharma Auto Industries',
    description:
      'Reach out for wholesale component supply, dealer account setup, or custom automotive wire-harness quotations.',
    type: 'website',
    siteName: 'Sharma Auto Industries',
  },
};

const DESK_NOTES = [
  {
    title: 'Wholesale & Dealer Orders',
    detail: 'MOQ guidance, GST billing, stock checks, and repeat dispatch queries.',
  },
  {
    title: 'Custom Wire-Harness RFQs',
    detail: 'Pinouts, cable lengths, connector specs, sleeves, and sample requests.',
  },
  {
    title: 'Quality & Spec Sheets',
    detail: 'Datasheet requests, batch traceability, and inspection follow-ups.',
  },
];

export default function Contact() {
  const telHref = SITE.phone ? `tel:${SITE.phone.replace(/\s+/g, '')}` : null;
  const mailHref = SITE.email ? `mailto:${SITE.email}` : null;

  return (
    <main className="bg-[#F5F7FA] text-[#172B3A]">
      
      {/* Header Banner */}
      {/* <section className="border-b border-white/10 bg-[#10243A] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#F28C28]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Direct B2B Support
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Contact Sharma Auto Industries
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-300 sm:text-lg">
              Reach out for wholesale component supply, dealer account setup, or
              custom automotive wire-harness quotations.
            </p>
          </div>
        </div>
      </section> */}

      <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#0B1A2B] text-white">
      {/* ===== Background video ===== */}
      <video
        className="absolute inset-0 -z-30 h-full w-full object-cover motion-reduce:hidden"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/wire-harness-poster.jpg"
        aria-hidden="true"
      >
        <source src="/videos/wire-harness.webm" type="video/webm" />
        <source src="/videos/wire-harness.mp4" type="video/mp4" />
      </video>

      {/* Static poster fallback for reduced-motion users */}
      <div
        className="absolute inset-0 -z-30 hidden bg-cover bg-center motion-reduce:block"
        style={{ backgroundImage: "url(/images/wire-harness-poster.jpg)" }}
        aria-hidden="true"
      />

      {/* ===== Overlays ===== */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-[#0B1A2B] via-[#10243A]/85 to-[#10243A]/40" />
      <div className="absolute inset-0 -z-20 bg-gradient-to-t from-[#0B1A2B] via-transparent to-transparent" />
      <div
        className="absolute inset-0 -z-10 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
        aria-hidden="true"
      />

      {/* Glow blobs */}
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

      {/* ===== Content ===== */}
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F28C28]/40 bg-[#F28C28]/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F28C28] backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F28C28] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F28C28]" />
            </span>
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Direct B2B Support
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Let&apos;s Wire Up Your{" "}
            <span className="bg-gradient-to-r from-[#F28C28] via-amber-300 to-[#F28C28] bg-clip-text text-transparent">
              Next Build
            </span>
          </h1>

          <p className="mt-3 text-lg font-semibold text-white/90 sm:text-xl">
            Contact Sharma Auto Industries
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Reach out for wholesale component supply, dealer account setup, or
            custom automotive wire-harness quotations — handled directly by our
            engineering and sales team.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="#contact-form"
              className="group inline-flex items-center gap-2 rounded-lg bg-[#F28C28] px-6 py-3 text-sm font-bold text-[#10243A] shadow-lg shadow-[#F28C28]/30 transition hover:-translate-y-0.5 hover:bg-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Request a Quotation
            </Link>
            <a
              href="tel:+910000000000"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Sales Desk
            </a>
          </div>
        </div>

        {/* Glass highlights */}
        {/* <ul className="mt-12 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { icon: Cable, title: "Custom Harnesses", text: "Built to your drawings" },
            { icon: Factory, title: "In-house Manufacturing", text: "Consistent QC at scale" },
            { icon: Zap, title: "Fast Quotes", text: "Response within 24 hrs" },
          ].map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 p-4 backdrop-blur-md transition hover:border-[#F28C28]/50 hover:bg-white/10"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F28C28]/15 text-[#F28C28]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold">{title}</p>
                <p className="text-xs text-slate-300">{text}</p>
              </div>
            </li>
          ))}
        </ul> */}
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

      

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Contact Details Column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
              <h2 className="text-lg font-bold text-[#10243A]">
                Facility &amp; Sales Desk
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Connect directly with our team using the details below.
              </p>

              <ul className="mt-6 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#10243A]/5 text-[#245B82]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold text-[#10243A]">Address</p>
                    <p className="mt-0.5 leading-relaxed text-slate-600">
                      {SITE.address}
                    </p>
                  </div>
                </li>

                {SITE.phone && telHref && (
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#10243A]/5 text-[#245B82]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-[#10243A]">Phone</p>
                      <a
                        href={telHref}
                        className="mt-0.5 inline-block text-slate-600 transition hover:text-[#F28C28]"
                      >
                        {SITE.phone}
                      </a>
                    </div>
                  </li>
                )}

                {SITE.email && mailHref && (
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#10243A]/5 text-[#245B82]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-[#10243A]">Email</p>
                      <a
                        href={mailHref}
                        className="mt-0.5 inline-block break-all text-slate-600 transition hover:text-[#F28C28]"
                      >
                        {SITE.email}
                      </a>
                    </div>
                  </li>
                )}

                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#10243A]/5 text-[#245B82]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold text-[#10243A]">Business Hours</p>
                    <p className="mt-0.5 text-slate-600">
                      Mon – Sat: 9:30 AM – 6:30 PM IST (Placeholder)
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Routing Guide */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
              <h2 className="text-base font-bold text-[#10243A]">
                How We Route Inquiries
              </h2>
              <div className="mt-4 space-y-3.5">
                {DESK_NOTES.map(({ title, detail }) => (
                  <div
                    key={title}
                    className="rounded-lg border border-slate-100 bg-[#F5F7FA] p-3.5"
                  >
                    <p className="text-sm font-semibold text-[#10243A]">
                      {title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                      {detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                  <FileSpreadsheet
                    className="h-4 w-4 text-[#245B82]"
                    aria-hidden="true"
                  />
                  Need exact pinouts or MOQs?
                </span>
                <Link
                  href="/dealer/rfqs/new"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#F28C28] transition hover:underline"
                >
                  Open RFQ Builder
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Inquiry Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
              <h2 className="text-lg font-bold text-[#10243A]">
                Contact Form for Enquiry
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Share your target SKUs, order volume, or harness notes and our
                desk will follow up.
              </p>
              <div className="mt-5">
                <InquiryForm />
              </div>
            </div>

            <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
              <strong>Demo Note:</strong> Contact details and operating hours are
              placeholders until replaced with verified Sharma Auto Industries
              records.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}