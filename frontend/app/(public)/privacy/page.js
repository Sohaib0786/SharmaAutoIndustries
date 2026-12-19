import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { SITE } from '@/lib/siteConfig';

export const metadata = {
  title: 'Privacy Policy – Sharma Auto Industries',
  description:
    'How Sharma Auto Industries handles B2B dealer account data, custom wire-harness RFQ drawings, billing records, cookies, and audit logs.',
  keywords: [
    'Sharma Auto Industries privacy policy',
    'B2B data protection',
    'RFQ attachment privacy',
    'GST billing records',
  ],
  alternates: {
    canonical: '/privacy',
  },
  openGraph: {
    title: 'Privacy Policy – Sharma Auto Industries',
    description:
      'Data handling, security controls, retention, and contact rights for Sharma Auto Industries B2B portals.',
    type: 'website',
    siteName: 'Sharma Auto Industries',
  },
};

const LAST_UPDATED = 'December 18, 2026';

const SECTIONS = [
  {
    id: 'scope',
    title: '1. Scope & Demo Notice',
    paragraphs: [
      `${SITE.name} ("we," "our," or "us") operates this B2B automotive components catalog, custom wire-harness RFQ configurator, dealer ordering portal, and ERP-Lite manufacturing workspace. This Privacy Policy describes how we process information submitted through our web application and API.`,
      'Demo build notice: Seeded accounts, catalog entries, invoices, and contact placeholders in non-production environments are for evaluation only. Replace placeholder contact details and confirm applicable statutory retention schedules before production launch.',
    ],
  },
  {
    id: 'information-collected',
    title: '2. Information We Collect',
    items: [
      'Account & RBAC credentials: Name, work email, role assignments (ADMIN, PRODUCTION, QC, DEALER, VIEWER), authentication status, and hashed passwords (Argon2id/bcrypt).',
      'B2B & tax records: Company name, billing and shipping addresses, GSTIN, PO numbers, payment terms, and wholesale order history.',
      'RFQ & engineering files: Wire-harness specifications, pin maps, quantities, target schedules, and uploaded wiring diagrams, PDFs, images, or CAD attachments.',
      'Inquiries & support messages: Contact form submissions, quotation negotiations, and operational notifications.',
      'Technical & audit telemetry: Session/CSRF cookies, rate-limit counters, request timestamps, and immutable audit_logs entries for inventory, batch, QC, and dispatch actions.',
    ],
  },
  {
    id: 'how-we-use-data',
    title: '3. How We Use Information',
    items: [
      'Authenticate users, enforce role-based access policies, and protect endpoints against abuse.',
      'Validate MOQs, compute server-side pricing/GST/shipping, prepare quotations, and convert approved RFQs into orders.',
      'Manage hierarchical BOMs, production batches, inventory ledger entries, QC gates, partial shipments, and PDF invoices/datasheets.',
      'Deliver transactional emails and queue/SMTP notifications regarding RFQs, approvals, and dispatches.',
      'Maintain traceability and compliance records across manufacturing and wholesale operations.',
    ],
  },
  {
    id: 'storage-security',
    title: '4. Storage, Signed Access & Security',
    paragraphs: [
      'Public catalog imagery may be served via configured media storage (such as Cloudinary or S3-compatible buckets), while sensitive RFQ drawings, CAD files, and generated PDFs (quotes, proforma invoices, GST invoices, and datasheets) are intended for private or time-limited signed access restricted by RBAC.',
      'Authentication relies on HttpOnly, SameSite-protected session/cookie controls, CSRF protection, parameterized MySQL queries, and TLS in transit.',
    ],
  },
  {
    id: 'sharing-retention',
    title: '5. Sharing & Retention',
    paragraphs: [
      'We do not sell personal or commercial data. Information is shared only with authorized internal teams (sales, engineering, production, QC, finance) and infrastructure providers required to host, store, or send transactional messages.',
      'Commercial invoices, GST records, shipment logs, and audit trails are retained as needed for accounting, warranty/traceability, and legal obligations, while draft or test records may be purged per environment policy.',
    ],
  },
  {
    id: 'cookies-rights',
    title: '6. Cookies & Your Rights',
    paragraphs: [
      'We use strictly necessary cookies for session continuity, CSRF defense, and portal state. Subject to applicable law and contract terms, authorized users may request profile corrections, credential resets, or account review through our sales/compliance desk.',
    ],
  },
];

export default function PrivacyPage() {
  const mailHref = SITE.email ? `mailto:${SITE.email}` : null;

  return (
    <main className="bg-[#F5F7FA] text-[#172B3A]">
      {/* Hero Header */}
      <section className="border-b border-white/10 bg-[#10243A] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#F28C28]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Legal &amp; Governance
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-300 sm:text-lg">
              How {SITE.name} collects, protects, and retains dealer accounts,
              custom harness RFQ attachments, and operational records.
            </p>
            <p className="mt-4 text-xs font-medium uppercase tracking-wider text-slate-400">
              Last updated: {LAST_UPDATED}
            </p>
          </div>
        </div>
      </section>

      {/* Body + Sticky On-Page Index */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <aside className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24 lg:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#10243A]">
              On This Page
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block rounded-md px-2.5 py-1.5 font-medium text-slate-600 transition hover:bg-[#F5F7FA] hover:text-[#10243A]"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact-privacy"
                  className="block rounded-md px-2.5 py-1.5 font-medium text-slate-600 transition hover:bg-[#F5F7FA] hover:text-[#10243A]"
                >
                  7. Privacy Contact
                </a>
              </li>
            </ul>
          </aside>

          <div className="space-y-6 lg:col-span-8">
            {SECTIONS.map((section) => (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
              >
                <h2 className="text-lg font-bold tracking-tight text-[#10243A] sm:text-xl">
                  {section.title}
                </h2>

                {section.paragraphs?.map((text) => (
                  <p
                    key={text}
                    className="mt-3 text-sm leading-7 text-slate-600 sm:text-base"
                  >
                    {text}
                  </p>
                ))}

                {section.items && (
                  <ul className="mt-3.5 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-600 sm:text-base">
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}

            <article
              id="contact-privacy"
              className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
            >
              <h2 className="text-lg font-bold tracking-tight text-[#10243A] sm:text-xl">
                7. Privacy Contact
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                For data access, correction, or attachment-handling questions,
                contact {SITE.name}
                {mailHref ? (
                  <>
                    {' '}
                    at{' '}
                    <a
                      href={mailHref}
                      className="font-semibold text-[#245B82] underline-offset-2 hover:text-[#F28C28] hover:underline"
                    >
                      {SITE.email}
                    </a>
                  </>
                ) : null}
                {SITE.address ? ` (${SITE.address})` : ''}.
              </p>

              <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#10243A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#245B82]"
                >
                  Contact Support
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/terms"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#10243A] transition hover:bg-slate-50"
                >
                  View Terms of Service
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}