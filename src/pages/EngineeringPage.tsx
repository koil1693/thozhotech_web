import { CheckCircle2, Lock, Server, ShieldAlert } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { CORE_VALUES, ENGINEERING_STANDARDS, STRATEGIC_APPROACH } from '../data/siteContent';

export function EngineeringPage() {
  return (
    <>
      <PageHeader
        eyebrow="Strategic Approach & Security"
        title="How we discover, design, build, and scale reliable systems"
        description="Our six-stage strategic approach pairs human-centered design with strong security, data protection, and ongoing support."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* 6-Step Strategic Approach */}
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orange-600">
              Our Strategic Approach
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
              Six steps from initial discovery to continuous growth
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {STRATEGIC_APPROACH.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-gradient-to-br from-sky-50/50 via-white to-amber-50/40 p-6 shadow-2xs"
                >
                  <span className="inline-flex rounded-md bg-amber-50 px-2.5 py-1 font-mono text-xs font-bold text-orange-600 ring-1 ring-amber-200/80">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-slate-950">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Security & Quality Standards */}
          <div className="mt-16">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#004A8F]">
              Security &amp; Engineering Discipline
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
              Reliable, secure, and scalable by design
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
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
                  <h3 className="mt-3 text-xl font-bold text-slate-950">{std.title}</h3>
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
          </div>

          {/* Core Values + Operational Readiness */}
          <div className="mt-14 grid gap-6 rounded-2xl border border-sky-200/80 bg-gradient-to-br from-sky-50 via-white to-amber-50/70 p-8 text-slate-900 shadow-xs md:grid-cols-3">
            <div>
              <ShieldAlert className="h-6 w-6 text-[#004A8F]" />
              <h3 className="mt-3 text-lg font-bold text-slate-950">Cybersecurity Focus</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Security audits, vulnerability assessments, access management, and data protection
                embedded across your web, mobile, and cloud systems.
              </p>
            </div>
            <div>
              <Server className="h-6 w-6 text-orange-500" />
              <h3 className="mt-3 text-lg font-bold text-slate-950">Cloud &amp; Continuity</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Resilient cloud hosting, automated data backups, and disaster recovery planning for
                uninterrupted daily operations.
              </p>
            </div>
            <div>
              <CheckCircle2 className="h-6 w-6 text-emerald-600" />
              <h3 className="mt-3 text-lg font-bold text-slate-950">Sustained Support</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Guided by {CORE_VALUES.map((v) => v.title).join(', ')}, we stay with you through
                maintenance, upgrades, and scaling.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
