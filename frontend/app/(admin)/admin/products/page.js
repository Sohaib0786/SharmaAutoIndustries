import Link from 'next/link';
import { ArrowRight, Cable, Factory, FileText, Phone, ShieldCheck } from 'lucide-react';

// Real harness insulation colours.
const WIRES = [
  { color: '#D93A2B', s: 90, t: 318, e: 200 },
  { color: '#F28C28', s: 190, t: 324, e: 262 },
  { color: '#F2C230', s: 290, t: 330, e: 324 },
  { color: '#2F9E5B', s: 390, t: 336, e: 386 },
  { color: '#2F7FD1', s: 490, t: 342, e: 448 },
  { color: '#E9EEF3', s: 560, t: 348, e: 510 },
];

const wirePath = ({ s, t, e }) =>
  `M0 ${s} C 200 ${s}, 260 ${t}, 460 ${t} L 700 ${t} C 860 ${t}, 900 ${e}, 1040 ${e}`;

const TICKER = [
  'Custom wire harnesses',
  'Connectors & terminals',
  'Cable assemblies',
  'Sleeves & protection',
  'Dealer & wholesale supply',
  'Batch traceability',
];

const TRUST = [
  { icon: Cable, title: 'Built to your drawings', text: 'Pinouts, lengths, connectors' },
  { icon: ShieldCheck, title: 'Traceable batches', text: 'Inspection follow-ups on request' },
  { icon: Factory, title: 'Dealer-ready supply', text: 'GST billing and repeat dispatch' },
];

/**
 * Server component. Usage in app/contact/page.jsx:
 *   <ContactHero displayClassName={display.className} telHref={telHref} />
 */
export default function ContactHero({ displayClassName = '', telHref = null }) {
  return (
    <section className="relative isolate overflow-hidden bg-[#070F1A] text-white">
      {/* ---------- Background video ---------- */}
      <video
        className="absolute inset-0 -z-40 h-full w-full scale-105 object-cover motion-reduce:hidden"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/video/wire-poster.jpg"
        aria-hidden="true"
      >
        <source src="/video/wire-manufacturing.mp4" type="video/mp4" />
      </video>
      <div
        className="absolute inset-0 -z-40 hidden bg-cover bg-center motion-reduce:block"
        style={{ backgroundImage: 'url(/video/wire-poster.jpg)' }}
        aria-hidden="true"
      />

      {/* ---------- Overlays ---------- */}
      <div className="absolute inset-0 -z-30 bg-gradient-to-r from-[#070F1A] via-[#0A1827]/90 to-[#0A1827]/35" />
      <div className="absolute inset-0 -z-30 bg-gradient-to-t from-[#070F1A] via-transparent to-[#070F1A]/60" />
      <div
        className="absolute inset-0 -z-20 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse at 30% 40%, black 20%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 30% 40%, black 20%, transparent 75%)',
        }}
        aria-hidden="true"
      />
      <div className="ch-breathe pointer-events-none absolute -left-32 bottom-0 -z-20 h-[28rem] w-[28rem] rounded-full bg-[#F28C28]/25 blur-[110px]" />
      <div className="ch-breathe pointer-events-none absolute -right-24 -top-24 -z-20 h-[26rem] w-[26rem] rounded-full bg-sky-500/20 blur-[110px] [animation-delay:-4s]" />

      {/* ---------- Wire harness illustration ---------- */}
      <svg
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-40 lg:opacity-100"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
        style={{
          maskImage: 'linear-gradient(to right, transparent 8%, black 52%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 8%, black 52%)',
        }}
      >
        {/* base wires draw themselves in */}
        {WIRES.map((w, i) => (
          <path
            key={`b${w.color}`}
            d={wirePath(w)}
            pathLength="100"
            stroke={w.color}
            strokeWidth="5"
            strokeLinecap="round"
            strokeOpacity="0.9"
            className="ch-draw"
            style={{ '--d': `${0.3 + i * 0.12}s` }}
          />
        ))}

        {/* trunk sleeve */}
        <g className="ch-fade" style={{ '--d': '1.4s' }}>
          <rect x="460" y="304" width="240" height="56" rx="26" fill="#050B14" fillOpacity="0.75" stroke="#fff" strokeOpacity="0.22" />
          {[500, 540, 580, 620, 660].map((x) => (
            <path key={x} d={`M${x} 306 L${x + 16} 358`} stroke="#fff" strokeOpacity="0.09" strokeWidth="2" />
          ))}
        </g>

        {/* connector housing + pins */}
        <g className="ch-fade" style={{ '--d': '1.6s' }}>
          <rect x="1040" y="160" width="92" height="400" rx="14" fill="#fff" fillOpacity="0.05" stroke="#fff" strokeOpacity="0.28" strokeWidth="1.5" />
          {WIRES.map((w) => (
            <g key={`p${w.color}`}>
              <circle cx="1040" cy={w.e} r="9" fill="#070F1A" stroke={w.color} strokeWidth="3" />
              <circle cx="1040" cy={w.e} r="3" fill={w.color} />
            </g>
          ))}
        </g>

        {/* travelling current pulses */}
        {WIRES.map((w, i) => (
          <path
            key={`c${w.color}`}
            d={wirePath(w)}
            pathLength="100"
            stroke="#fff"
            strokeWidth="3"
            strokeLinecap="round"
            className="ch-pulse"
            style={{ '--d': `${2.2 + i * 0.45}s`, filter: `drop-shadow(0 0 6px ${w.color})` }}
          />
        ))}
      </svg>

      {/* ---------- Content ---------- */}
      <div className="mx-auto max-w-7xl px-4 pb-52 pt-20 sm:px-6 sm:pb-56 sm:pt-28 lg:px-8 lg:pb-60 lg:pt-36">
        <div className="max-w-3xl">
          <p
            className="ch-up inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-md"
            style={{ '--d': '0s' }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2F9E5B] opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2F9E5B]" />
            </span>
            Sales desk open for B2B enquiries
          </p>

          <h1
            className={`${displayClassName} mt-7 text-[3.4rem] font-extrabold uppercase leading-[0.9] tracking-tight sm:text-7xl lg:text-[6.5rem]`}
          >
            <span className="ch-up block" style={{ '--d': '0.12s' }}>
              Tell us what
            </span>
            <span className="ch-up block" style={{ '--d': '0.24s' }}>
              needs wiring.
            </span>
            <span
              className="ch-up relative mt-3 inline-block bg-gradient-to-r from-[#F28C28] via-[#FFC76B] to-[#F28C28] bg-clip-text pb-3 text-transparent"
              style={{ '--d': '0.4s' }}
            >
              We&apos;ll quote it.
              <svg
                className="absolute -bottom-0.5 left-0 h-3 w-full"
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8 C 60 0, 120 12, 180 5 S 280 4, 298 7"
                  pathLength="100"
                  stroke="#F28C28"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="ch-draw"
                  style={{ '--d': '1s' }}
                />
              </svg>
            </span>
          </h1>

          <p className="ch-up mt-8 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg" style={{ '--d': '0.55s' }}>
            Wholesale component supply, dealer account setup, or custom automotive
            wire-harness quotations, handled directly by our engineering and sales team.
          </p>

          <div className="ch-up mt-9 flex flex-wrap items-center gap-3" style={{ '--d': '0.7s' }}>
            <Link
              href="#enquiry"
              className="group inline-flex items-center gap-2 rounded-md bg-[#F28C28] px-7 py-3.5 text-sm font-semibold text-[#10243A] shadow-[0_10px_30px_-8px_rgba(242,140,40,0.7)] transition hover:-translate-y-0.5 hover:bg-[#ffa13f] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#070F1A] motion-reduce:transition-none"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Request a quotation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
            </Link>
            {telHref && (
              <a
                href={telHref}
                className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white/50 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call the sales desk
              </a>
            )}
          </div>

          <ul className="mt-12 grid max-w-2xl gap-3 sm:grid-cols-3">
            {TRUST.map(({ icon: Icon, title, text }, i) => (
              <li
                key={title}
                className="ch-up flex items-start gap-3 rounded-xl border border-white/12 bg-white/[0.06] p-3.5 backdrop-blur-md transition hover:border-[#F28C28]/50 hover:bg-white/10"
                style={{ '--d': `${0.85 + i * 0.1}s` }}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F28C28]/15 text-[#F28C28]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold leading-tight">{title}</p>
                  <p className="mt-0.5 text-xs text-slate-300">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ---------- Capability ticker (sits above the form-card overlap) ---------- */}
      <div className="absolute inset-x-0 bottom-24 border-y border-white/10 bg-[#070F1A]/70 backdrop-blur-md sm:bottom-28" aria-hidden="true">
        <div className="overflow-hidden py-3">
          <div className="ch-marquee flex w-max items-center">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center">
                {TICKER.map((t) => (
                  <span key={`${k}${t}`} className="flex items-center text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
                    <span className="px-6">{t}</span>
                    <span className="h-1.5 w-1.5 rotate-45 bg-[#F28C28]" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- Wire-colour stripe ---------- */}
      <div className="absolute inset-x-0 bottom-0 flex h-1.5" aria-hidden="true">
        {WIRES.map((w) => (
          <span key={w.color} className="h-full flex-1" style={{ backgroundColor: w.color }} />
        ))}
      </div>

      <style>{`
        .ch-up { opacity: 0; transform: translateY(20px); animation: ch-up .85s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d, 0s); }
        @keyframes ch-up { to { opacity: 1; transform: none; } }

        .ch-draw { stroke-dasharray: 100; stroke-dashoffset: 100; animation: ch-draw 1.6s ease-out forwards; animation-delay: var(--d, 0s); }
        @keyframes ch-draw { to { stroke-dashoffset: 0; } }

        .ch-fade { opacity: 0; animation: ch-fade .8s ease-out forwards; animation-delay: var(--d, 0s); }
        @keyframes ch-fade { to { opacity: 1; } }

        .ch-pulse { stroke-dasharray: 6 94; opacity: 0; animation: ch-run 3.6s linear infinite; animation-delay: var(--d, 2s); }
        @keyframes ch-run {
          0%   { stroke-dashoffset: 6;   opacity: 0; }
          8%   { opacity: 1; }
          92%  { opacity: 1; }
          100% { stroke-dashoffset: -94; opacity: 0; }
        }

        .ch-breathe { animation: ch-breathe 9s ease-in-out infinite; }
        @keyframes ch-breathe { 0%,100% { opacity: .75; transform: scale(1); } 50% { opacity: 1; transform: scale(1.12); } }

        .ch-marquee { animation: ch-scroll 32s linear infinite; }
        @keyframes ch-scroll { to { transform: translateX(-50%); } }

        @media (prefers-reduced-motion: reduce) {
          .ch-up, .ch-fade { opacity: 1; transform: none; animation: none; }
          .ch-draw { stroke-dashoffset: 0; animation: none; }
          .ch-pulse { display: none; }
          .ch-breathe, .ch-marquee { animation: none; }
        }
      `}</style>
    </section>
  );
}