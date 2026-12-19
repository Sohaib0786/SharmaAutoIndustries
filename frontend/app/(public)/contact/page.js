import Link from 'next/link';
import {
  ArrowRight,
  Clock,
  FileSpreadsheet,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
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
      <section className="border-b border-white/10 bg-[#10243A] text-white">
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