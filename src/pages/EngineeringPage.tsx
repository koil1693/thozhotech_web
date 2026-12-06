import { useState } from 'react';
import { CheckCircle2, Lock, Server, ShieldAlert } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { CORE_VALUES, ENGINEERING_STANDARDS, STRATEGIC_APPROACH } from '../data/siteContent';

const READINESS_TABS = [
  {
    id: 'security',
    label: 'Cybersecurity Focus',
    icon: ShieldAlert,
    title: 'Security audits, access management & data protection',
    description:
      'Every application is built around role-scoped access, server-side input validation, strict Content Security Policies, and regular vulnerability checks.',
    bullets: [
      'Role-based authorization verified at API boundaries',
      'Zero third-party font/tracker leakage',
      'HTTPS encryption and hardened security headers',
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & Continuity',
    icon: Server,
    title: 'Resilient hosting, automated backups & recovery',
    description:
      'Infrastructure is configured for high uptime with automated backup schedules, disaster recovery planning, and clean containerized rollouts.',
    bullets: [
      'Portable container-ready deployments',
      'Scheduled database & asset backups',
      'Health checks and live uptime monitoring',
    ],
  },
  {
    id: 'support',
    label: 'Sustained Support',
    icon: CheckCircle2,
    title: 'Guided by Trust, Clarity, Craft & Integrity',
    description: `Grounded in ${CORE_VALUES.map((v) => v.title).join(', ')}, we partner with your team after launch through updates, maintenance, and feature scaling.`,
    bullets: [
      'Responsive technical support within 1 business day',
      'Proactive framework & security patching',
      'Clean, maintainable codebases your team owns',
    ],
  },
] as const;

export function EngineeringPage() {
  const [activeTabId, setActiveTabId] = useState<(typeof READINESS_TABS)[number]['id']>('security');
  const activeTab = READINESS_TABS.find((t) => t.id === activeTabId) ?? READINESS_TABS[0];
  const TabIcon = activeTab.icon;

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
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0062C3]">
              Our Strategic Approach
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
              Six steps from initial discovery to continuous growth
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {STRATEGIC_APPROACH.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-gradient-to-br from-[#F2F7FD] via-white to-[#F6F9FD] p-6 shadow-2xs transition-all duration-150 hover:border-[#BFDBFA] hover:shadow-sm"
                >
                  <span className="inline-flex rounded-md bg-[#EBF4FD] px-2.5 py-1 font-mono text-xs font-bold text-[#0A3C6D] ring-1 ring-[#BFDBFA]">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-slate-950">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4C4C4A]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Security & Quality Standards */}
          <div className="mt-16">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0A3C6D]">
              Security &amp; Engineering Discipline
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
              Reliable, secure, and scalable by design
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {ENGINEERING_STANDARDS.map((std) => (
                <article
                  key={std.code}
                  className="rounded-2xl border border-slate-200 bg-[#F9FBFE] p-7 shadow-2xs transition-all duration-150 hover:border-[#BFDBFA] hover:bg-white hover:shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#0062C3]">
                      {std.code}
                    </span>
                    <Lock className="h-4 w-4 text-[#0A3C6D]" />
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-slate-950">{std.title}</h3>
                  <p className="mt-2 rounded-lg border border-[#D6E6F7] bg-[#F2F7FD] px-3 py-2 text-xs font-medium text-slate-800">
                    Principle: {std.principle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4C4C4A]">
                    {std.implementation}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-slate-200/70 pt-4">
                    {std.controls.map((control) => (
                      <li key={control} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0062C3]" />
                        <span>{control}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* Interactive Operational Readiness Panel */}
          <div className="mt-14 rounded-2xl border border-[#BFDBFA] bg-gradient-to-br from-[#F2F7FD] via-white to-[#EBF4FD]/70 p-7 text-slate-900 shadow-xs sm:p-9">
            <div className="flex flex-wrap gap-2 border-b border-[#D6E6F7] pb-5" role="tablist">
              {READINESS_TABS.map((tab) => {
                const active = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      active
                        ? 'bg-[#0062C3] text-white shadow-xs'
                        : 'border border-[#BFDBFA] bg-white text-[#4C4C4A] hover:bg-[#EBF4FD] hover:text-[#0A3C6D]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2.5">
                  <TabIcon className="h-6 w-6 text-[#0062C3]" />
                  <h3 className="text-xl font-bold text-slate-950">{activeTab.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#4C4C4A] sm:text-base">
                  {activeTab.description}
                </p>
              </div>
              <ul className="space-y-2.5 rounded-xl border border-white bg-white/95 p-5 shadow-2xs lg:col-span-5">
                {activeTab.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0062C3]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
