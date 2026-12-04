import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Building2,
  CheckCircle2,
  Layers,
  Lock,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import {
  COMPANY_INFO,
  CORE_PILLARS,
  DELIVERY_PROCESS,
  SOLUTION_BLUEPRINTS,
  TECH_STACK_GROUPS,
  TRUST_SIGNALS,
  type Pillar,
} from '../data/siteContent';
import { CtaBanner } from '../components/CtaBanner';

const PILLAR_ICONS: Record<Pillar['icon'], typeof ShieldCheck> = {
  shield: ShieldCheck,
  building: Building2,
  layers: Layers,
  activity: Activity,
};

export function HomePage() {
  return (
    <>
      {/* Hero Section (Bright Light Gradient) */}
      <section className="relative overflow-hidden border-b border-sky-100 bg-gradient-to-br from-sky-50/70 via-white to-amber-50/50">
        <div className="bg-arch-grid pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-sky-300/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-12 h-80 w-80 rounded-full bg-amber-300/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/90 px-3.5 py-1 text-xs font-semibold text-[#004A8F] shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              {COMPANY_INFO.brandTagline} · Web, Mobile & Cloud Engineering
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
              {COMPANY_INFO.tagline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {COMPANY_INFO.subTagline} From double-entry financial cores and Maker-Checker
              workflows to multi-role institutional portals, we build software organizations can
              rely on.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/solutions"
                className="inline-flex items-center gap-2 rounded-lg bg-[#004A8F] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#003b73]"
              >
                Explore Solutions
                <ArrowRight className="h-4 w-4 text-amber-300" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-2xs transition-colors hover:border-sky-300 hover:bg-sky-50/40"
              >
                Schedule a Consultation
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-200/80 pt-8 sm:grid-cols-4">
              {TRUST_SIGNALS.map((signal) => (
                <div key={signal.label}>
                  <dt className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500">
                    {signal.label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-slate-900">{signal.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Bright Architectural System Diagram Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-sky-200/90 bg-white/95 p-6 text-slate-900 shadow-xl shadow-sky-900/5 backdrop-blur-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-[#004A8F]" />
                  <span className="font-mono text-xs font-semibold text-slate-700">
                    SYSTEM ARCHITECTURE BLUEPRINT
                  </span>
                </div>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700">
                  AUDIT-READY
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                <div className="rounded-xl border border-sky-100 bg-sky-50/70 p-3.5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-700">
                    01 · Delivery Channels
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-950">
                    Web Portals · Cross-Platform Mobile · Partner APIs
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Role-based portals, offline-capable field apps & multilingual UIs
                  </p>
                </div>

                <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 p-3.5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-orange-700">
                    02 · Control & Domain Plane
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-950">
                    RBAC · Maker-Checker · Idempotency · Workflows
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Tenant-isolated services enforcing approvals and SLA timers
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/70 p-3.5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                    03 · Ledger & Evidence Core
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-950">
                    Double-Entry Journals · Append-Only Audit · Telemetry
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Reconcilable records, certified PDF exports & live observability
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                <span className="flex items-center gap-1.5 font-medium text-slate-700">
                  <Lock className="h-3.5 w-3.5 text-emerald-600" />
                  Zero-trust & role-enforced
                </span>
                <Link
                  to="/engineering"
                  className="font-semibold text-[#004A8F] transition-colors hover:text-sky-700"
                >
                  View Standards →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orange-600">
              Core Capabilities
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Built for workflows where accuracy cannot be compromised
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              We focus on software that runs critical daily operations—money movement,
              institutional administration, multi-tenant SaaS, and infrastructure visibility.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {CORE_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              return (
                <article
                  key={pillar.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-7 shadow-2xs transition-all hover:border-sky-200 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#004A8F]">
                        {pillar.tag}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-[#004A8F] ring-1 ring-sky-100">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-slate-950">{pillar.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {pillar.summary}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-slate-200/70 pt-5">
                      {pillar.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Anonymous Solution Blueprints */}
      <section className="border-y border-slate-200 bg-slate-50/70 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#004A8F]">
                Solution Blueprints
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Proven architectures we adapt to your business
              </h2>
            </div>
            <Link
              to="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004A8F] hover:text-sky-700"
            >
              Explore Industries Served
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {SOLUTION_BLUEPRINTS.map((bp) => (
              <div
                key={bp.code}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold text-orange-600">
                      {bp.code} · {bp.category}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-xl font-bold text-slate-950">{bp.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    <span className="font-semibold text-slate-900">Challenge: </span>
                    {bp.challenge}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    <span className="font-semibold text-slate-900">Architecture: </span>
                    {bp.architecture}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {bp.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                  {bp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-sky-100 bg-sky-50/70 px-2.5 py-1 font-mono text-xs font-medium text-[#004A8F]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bright Delivery Process & Tech Stack */}
      <section className="bg-gradient-to-b from-sky-50/80 via-white to-amber-50/40 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#004A8F]">
              How We Work
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Disciplined engineering from whiteboard to production
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DELIVERY_PROCESS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:border-sky-200 hover:shadow-sm"
              >
                <span className="inline-flex rounded-md bg-amber-50 px-2.5 py-1 font-mono text-xs font-bold text-orange-600 ring-1 ring-amber-200/80">
                  STEP {item.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Technology Stack Band */}
          <div className="mt-16 rounded-2xl border border-slate-200 bg-white p-7 shadow-2xs sm:p-9">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orange-600">
              Core Engineering Stack
            </p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {TECH_STACK_GROUPS.map((group) => (
                <div key={group.category}>
                  <h3 className="text-sm font-bold text-slate-950">{group.category}</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
