import { CheckCircle2, Lock, Server, ShieldAlert } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { ENGINEERING_STANDARDS, TECH_STACK_GROUPS } from '../data/siteContent';

export function EngineeringPage() {
  return (
    <>
      <PageHeader
        eyebrow="Engineering & Security Standards"
        title="Software designed to hold up under real audits and production load"
        description="Good interfaces matter, but trust is won in the backend—through strict authorization, idempotent transactions, clear data isolation, and observable deployments."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {ENGINEERING_STANDARDS.map((std) => (
              <article
                key={std.code}
                className="rounded-2xl border border-slate-200 bg-slate-50/40 p-7 shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#004A8F]">
                    {std.code}
                  </span>
                  <Lock className="h-4 w-4 text-orange-500" />
                </div>
                <h2 className="mt-3 text-xl font-bold text-slate-950">{std.title}</h2>
                <p className="mt-2 rounded-lg border border-sky-100 bg-sky-50/70 px-3 py-2 text-xs font-medium text-slate-800">
                  Principle: {std.principle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {std.implementation}
                </p>
                <ul className="mt-5 space-y-2 border-t border-slate-200/70 pt-4">
                  {std.controls.map((control) => (
                    <li key={control} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{control}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Bright Operational Readiness Highlights */}
          <div className="mt-14 grid gap-6 rounded-2xl border border-sky-200/80 bg-gradient-to-br from-sky-50 via-white to-amber-50/70 p-8 text-slate-900 shadow-xs md:grid-cols-3">
            <div>
              <ShieldAlert className="h-6 w-6 text-[#004A8F]" />
              <h3 className="mt-3 text-lg font-bold text-slate-950">Defensible Security Posture</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Stateless authentication, rate limiting, security headers, and strict server-side
                schema validation built into every API boundary.
              </p>
            </div>
            <div>
              <Server className="h-6 w-6 text-orange-500" />
              <h3 className="mt-3 text-lg font-bold text-slate-950">Portable Deployment</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Containerized via Docker with reproducible database migrations so you can host on
                private servers or major cloud providers without lock-in.
              </p>
            </div>
            <div>
              <CheckCircle2 className="h-6 w-6 text-emerald-600" />
              <h3 className="mt-3 text-lg font-bold text-slate-950">Maintainable Codebases</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Clear module boundaries, typed contracts, and automated test suites that allow
                internal teams to onboard and extend features cleanly.
              </p>
            </div>
          </div>

          {/* Tech Matrix */}
          <div className="mt-14">
            <h2 className="text-2xl font-bold text-slate-950">Technology Ecosystem</h2>
            <p className="mt-2 text-sm text-slate-600">
              We select proven, widely supported technologies matched to your team and operational
              scale.
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {TECH_STACK_GROUPS.map((group) => (
                <div
                  key={group.category}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-5"
                >
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#004A8F]">
                    {group.category}
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-sm font-medium text-slate-800">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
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
