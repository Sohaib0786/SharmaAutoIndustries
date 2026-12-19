import Link from 'next/link';
import { ArrowRight, FileText } from 'lucide-react';
import { SITE } from '@/lib/siteConfig';

export const metadata = {
  title: 'Terms of Service – Sharma Auto Industries',
  description:
    'Terms governing B2B dealer accounts, MOQ-enforced wholesale orders, GST invoicing, custom wire-harness RFQs, QC gates, partial shipments, and ERP audit controls.',
  keywords: [
    'Sharma Auto Industries terms of service',
    'B2B wholesale terms',
    'custom wire harness RFQ terms',
    'MOQ and GST billing',
    'partial shipment policy',
  ],
  alternates: {
    canonical: '/terms',
  },
  openGraph: {
    title: 'Terms of Service – Sharma Auto Industries',
    description:
      'Commercial and platform terms for Sharma Auto Industries catalog browsing, custom harness RFQs, dealer orders, and dispatches.',
    type: 'website',
    siteName: 'Sharma Auto Industries',
  },
};

const LAST_UPDATED = 'December 18, 2026';

const SECTIONS = [
  {
    id: 'acceptance',
    title: '1. Acceptance & Demo Build Notice',
    paragraphs: [
      `These Terms of Service ("Terms") govern access to and use of the ${SITE.name} B2B automotive components catalog, custom wire-harness RFQ configurator, dealer ordering portal, and ERP-Lite manufacturing tools.`,
      'Demo build notice: Seeded SKUs, pricing tiers, demo credentials, sample invoices, and placeholder contact records in non-production deployments are for evaluation only. Execute formal master supply agreements and verify tax/legal disclosures before live commercial use.',
    ],
  },
  {
    id: 'accounts-rbac',
    title: '2. Accounts, Roles & Acceptable Use',
    items: [
      'Authorized B2B buyers, dealers, and internal staff must maintain accurate registration details, billing/shipping addresses, and GSTIN records.',
      'Access is enforced via role-based access control (ADMIN, PRODUCTION, QC, DEALER, VIEWER). Users may only act within permissions assigned to their account.',
      'You agree not to bypass authentication, CSRF protections, rate limits, MOQ rules, or signed-storage boundaries, nor submit unlawful or malware-infected attachments.',
    ],
  },
  {
    id: 'rfqs-drawings',
    title: '3. Custom Harness RFQs & Engineering Attachments',
    items: [
      'Submitted pin maps, wire gauges, connector specs, sleeving requests, target volumes, and uploaded diagrams/CAD files must be accurate and free of third-party IP infringement.',
      'RFQ status progression (Submitted, Under Technical Review, Clarification Required, Quotation Prepared, Quotation Sent, Negotiation, Approved, Rejected, Converted to Order) does not bind either party until a formal quotation is accepted.',
      'Lead times, tooling/NRE charges, and MOQs depend on component availability, BOM revision, and engineering sign-off.',
    ],
  },
  {
    id: 'pricing-orders-billing',
    title: '4. Pricing, MOQs, Taxes & Order Lifecycle',
    items: [
      'Dealer tier pricing may be gated behind authentication. All order totals, tier discounts, GST, and shipping charges are recomputed server-side; client-side totals are non-binding.',
      'Orders move through Draft, Pending Approval, Confirmed, In Production, Ready for Dispatch, Partially Dispatched, Dispatched, Delivered, and Cancelled states subject to credit/payment terms and PO verification.',
      'Generated quotes, proforma invoices, and GST invoices are provided for billing and reconciliation; clerical or stock-allocation discrepancies must be flagged promptly.',
    ],
  },
  {
    id: 'qc-dispatch-returns',
    title: '5. Quality Gates, Partial Shipments & Claims',
    items: [
      'Only quantities cleared through family-specific QC inspections (continuity, pin mapping, lighting, sound, and visual/physical checks) are eligible for dispatch.',
      'Partial shipments and repeat orders are supported where agreed; risk of loss and transit claims follow the INCOTERMS or dispatch terms stated on the order or invoice.',
      'Shortages, damaged cartons, or specification deviations must be reported with batch/order references within the inspection window specified on your commercial agreement.',
    ],
  },
  {
    id: 'audit-liability',
    title: '6. Audit Logs & Limitation of Liability',
    paragraphs: [
      'Inventory ledger movements, batch completions, QC outcomes, and administrative changes are recorded in audit logs for operational traceability. To the maximum extent permitted by law, neither party is liable for indirect, incidental, or consequential damages arising from platform downtime, draft estimates, or unverified demo data.',
    ],
  },
];

export default function TermsPage() {
  const mailHref = SITE.email ? `mailto:${SITE.email}` : null;

  return (
    <main className="bg-[#F5F7FA] text-[#172B3A]">
      {/* Hero Header */}
      <section className="border-b border-white/10 bg-[#10243A] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#F28C28]">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Legal &amp; Commercial Terms
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Terms of Service
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-300 sm:text-lg">
              Commercial and platform terms for {SITE.name} wholesale catalog
              orders, custom harness RFQs, dealer portals, and dispatch
              workflows.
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
                  href="#contact-terms"
                  className="block rounded-md px-2.5 py-1.5 font-medium text-slate-600 transition hover:bg-[#F5F7FA] hover:text-[#10243A]"
                >
                  7. Commercial Inquiries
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
              id="contact-terms"
              className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
            >
              <h2 className="text-lg font-bold tracking-tight text-[#10243A] sm:text-xl">
                7. Commercial Inquiries
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                For dealer agreements, GST billing clarification, or custom
                harness RFQ terms, contact {SITE.name}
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
                  Contact Sales Desk
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/privacy"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#10243A] transition hover:bg-slate-50"
                >
                  View Privacy Policy
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}