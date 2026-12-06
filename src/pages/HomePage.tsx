import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  CloudCog,
  Code2,
  Compass,
  Globe,
  GraduationCap,
  HeartHandshake,
  Megaphone,
  Palette,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import {
  ABOUT_CONTENT,
  COMPANY_INFO,
  HOME_SERVICE_HIGHLIGHTS,
  INDUSTRIES_LIST,
  STRATEGIC_APPROACH,
  type ServiceCategory,
  WHY_CHOOSE_CARDS,
} from '../data/siteContent';
import { CtaBanner } from '../components/CtaBanner';

const SERVICE_ICONS: Record<ServiceCategory['icon'], typeof Code2> = {
  code: Code2,
  globe: Globe,
  smartphone: Smartphone,
  graduation: GraduationCap,
  compass: Compass,
  cloud: CloudCog,
  chart: BarChart3,
  shield: ShieldCheck,
  palette: Palette,
  megaphone: Megaphone,
};

const STEP_OUTCOMES: Record<string, { focus: string; outcome: string }> = {
  '01': {
    focus: 'Stakeholder interviews, workflow mapping & pain-point clarity',
    outcome: 'Shared understanding of goals, scope & priorities before code starts',
  },
  '02': {
    focus: 'Interactive wireframes, role permissions & system blueprints',
    outcome: 'Clear visual screens and practical architecture signed off early',
  },
  '03': {
    focus: 'Modular web, mobile & backend builds with regular demos',
    outcome: 'Clean, testable software built in transparent milestones',
  },
  '04': {
    focus: 'Production hardening, data migration & guided staff rollout',
    outcome: 'Smooth go-live with minimal interruption to daily operations',
  },
  '05': {
    focus: 'Health monitoring, backups, security updates & fast help',
    outcome: 'Peace of mind knowing real people stand behind your system',
  },
  '06': {
    focus: 'Performance tuning, new modules & multi-branch expansion',
    outcome: 'A platform that grows smoothly alongside your organization',
  },
};

export function HomePage() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const currentStep = STRATEGIC_APPROACH[activeStepIdx];
  const currentMeta = STEP_OUTCOMES[currentStep.step];

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#D6E6F7] bg-gradient-to-br from-[#EDF5FE] via-white to-[#F4F8FD]">
        <div className="bg-arch-grid pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-[#0062C3]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-12 h-80 w-80 rounded-full bg-[#0A3C6D]/8 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFA] bg-white/95 px-3.5 py-1 text-xs font-semibold text-[#0A3C6D] shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[#0062C3]" />
              {COMPANY_INFO.name} · {COMPANY_INFO.brandTagline}
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {COMPANY_INFO.tagline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4C4C4A] sm:text-lg">
              {COMPANY_INFO.subTagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/solutions"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0062C3] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0A3C6D] hover:shadow-md"
              >
                Explore Services
                <ArrowRight className="h-4 w-4 text-sky-200" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[#BFDBFA] bg-white px-5 py-3 text-sm font-semibold text-[#0A3C6D] shadow-2xs transition-all duration-150 hover:-translate-y-0.5 hover:border-[#0062C3] hover:bg-[#F2F7FD]"
              >
                Talk to Us
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200/80 pt-7">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Capabilities
                </p>
                <p className="mt-1 text-sm font-bold text-slate-950">10 Service Pillars</p>
              </div>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Reach
                </p>
                <p className="mt-1 text-sm font-bold text-slate-950">9 Industries</p>
              </div>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Delivery
                </p>
                <p className="mt-1 text-sm font-bold text-slate-950">Web · Mobile · Cloud</p>
              </div>
            </div>
          </div>

          {/* Core Philosophy Card */}
          <div className="animate-fade-up lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#BFDBFA] bg-white/95 shadow-xl shadow-[#0A3C6D]/8">
              <div className="h-1.5 w-full bg-gradient-to-r from-[#0A3C6D] via-[#0062C3] to-sky-400" />
              <div className="p-6 text-slate-900">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2">
                    <HeartHandshake className="h-5 w-5 text-[#0062C3]" />
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4C4C4A]">
                      Our Core Philosophy
                    </span>
                  </div>
                  <span className="rounded-full border border-[#BFDBFA] bg-[#EBF4FD] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0A3C6D]">
                    THOZHO
                  </span>
                </div>

                <div className="mt-5 space-y-3.5">
                  {ABOUT_CONTENT.philosophy.map((item, idx) => (
                    <div
                      key={item.title}
                      className={`rounded-xl border p-3.5 transition-transform duration-150 hover:translate-x-0.5 ${
                        idx === 0
                          ? 'border-[#D6E6F7] bg-[#F2F7FD]'
                          : idx === 1
                            ? 'border-slate-200 bg-slate-50/80'
                            : 'border-[#BFDBFA] bg-[#EBF4FD]/60'
                      }`}
                    >
                      <p className="text-sm font-bold text-slate-950">{item.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#4C4C4A]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                  <span className="font-medium text-[#4C4C4A]">
                    Human-first · Practical · Long-term
                  </span>
                  <Link
                    to="/about"
                    className="font-semibold text-[#0062C3] transition-colors hover:text-[#0A3C6D]"
                  >
                    About Us →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why "Thozho"? + Vision & Mission */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0062C3]">
                Why &ldquo;Thozho&rdquo;?
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                Technology that works beside your team, not above them
              </h2>
              <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#4C4C4A] sm:text-base">
                <p>{ABOUT_CONTENT.introParagraphs[0]}</p>
                <p>{ABOUT_CONTENT.introParagraphs[1]}</p>
              </div>
              <Link
                to="/about"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0062C3] hover:text-[#0A3C6D]"
              >
                Read Our Story &amp; Values
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="space-y-5 lg:col-span-6">
              <div className="rounded-2xl border border-[#D6E6F7] bg-gradient-to-br from-[#F2F7FD] to-white p-6 shadow-2xs">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0A3C6D]">
                  Our Vision
                </p>
                <p className="mt-2 text-base font-medium leading-relaxed text-slate-800">
                  {ABOUT_CONTENT.vision}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-6 shadow-2xs">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0062C3]">
                  Our Mission
                </p>
                <ul className="mt-3 space-y-3">
                  {ABOUT_CONTENT.mission.map((item) => (
                    <li key={item.title} className="flex items-start gap-2.5 text-sm text-[#4C4C4A]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0062C3]" />
                      <span>
                        <strong className="font-semibold text-slate-950">{item.title}: </strong>
                        {item.description}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Clickable Capability Cards (6 on Home -> All 10 on /solutions) */}
      <section className="border-y border-slate-200 bg-[#F6F9FD] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0062C3]">
                What We Build
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Focused capabilities across software, web, mobile, and cloud
              </h2>
            </div>
            <Link
              to="/solutions"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#BFDBFA] bg-white px-4 py-2 text-sm font-semibold text-[#0A3C6D] shadow-2xs transition-colors hover:bg-[#EBF4FD]"
            >
              Explore All 10 Services
              <ArrowRight className="h-4 w-4 text-[#0062C3]" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_SERVICE_HIGHLIGHTS.map((service) => {
              const Icon = SERVICE_ICONS[service.icon];
              return (
                <Link
                  key={service.id}
                  to={`/solutions#${service.id}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-[#7AB8F5] hover:shadow-lg hover:shadow-[#0A3C6D]/8"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#0062C3]">
                        {service.number}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EBF4FD] text-[#0A3C6D] ring-1 ring-[#D6E6F7] transition-colors group-hover:bg-[#0062C3] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-950 group-hover:text-[#0062C3]">
                      {service.shortTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4C4C4A]">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {service.items.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#D6E6F7] bg-[#F2F7FD] px-2 py-0.5 font-mono text-[11px] font-medium text-[#0A3C6D]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0062C3] opacity-85 transition-opacity group-hover:opacity-100">
                      Explore {service.title} <ChevronRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Strategic Approach Stepper */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0062C3]">
                How We Work
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                A steady path from discovery to everyday scale
              </h2>
            </div>
            <Link
              to="/engineering"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0062C3] hover:text-[#0A3C6D]"
            >
              Full Engineering Standards <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Step Selector Pills */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-2">
              {STRATEGIC_APPROACH.map((item, idx) => {
                const isActive = idx === activeStepIdx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    aria-pressed={isActive}
                    className={`rounded-xl border p-4 text-left transition-all duration-150 ${
                      isActive
                        ? 'border-[#0062C3] bg-[#EBF4FD] shadow-sm ring-1 ring-[#BFDBFA]'
                        : 'border-slate-200 bg-white hover:border-[#BFDBFA] hover:bg-[#F6F9FD]'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-bold ${
                        isActive ? 'text-[#0062C3]' : 'text-slate-400'
                      }`}
                    >
                      {item.step}
                    </span>
                    <p
                      className={`mt-1 text-base font-bold ${
                        isActive ? 'text-[#0A3C6D]' : 'text-slate-900'
                      }`}
                    >
                      {item.title}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Step Detail Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#BFDBFA] bg-gradient-to-br from-[#F2F7FD] via-white to-[#EBF4FD]/60 p-7 shadow-sm lg:col-span-7 sm:p-9">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex rounded-md bg-[#EBF4FD] px-2.5 py-1 font-mono text-xs font-bold text-[#0A3C6D] ring-1 ring-[#BFDBFA]">
                    STAGE {currentStep.step} OF 06
                  </span>
                  <span className="font-mono text-xs text-slate-500">Click stages to explore</span>
                </div>

                <h3 className="mt-4 text-2xl font-extrabold text-slate-950 sm:text-3xl">
                  {currentStep.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#4C4C4A]">
                  {currentStep.description}
                </p>

                <div className="mt-6 grid gap-4 border-t border-slate-200/70 pt-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#D6E6F7] bg-white p-4">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0062C3]">
                      Key Focus
                    </p>
                    <p className="mt-1.5 text-sm text-[#4C4C4A]">{currentMeta.focus}</p>
                  </div>
                  <div className="rounded-xl border border-[#D6E6F7] bg-white p-4">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A3C6D]">
                      What You Get
                    </p>
                    <p className="mt-1.5 text-sm text-[#4C4C4A]">{currentMeta.outcome}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveStepIdx((prev) =>
                      prev === 0 ? STRATEGIC_APPROACH.length - 1 : prev - 1
                    )
                  }
                  className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#4C4C4A] hover:bg-[#F2F7FD]"
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveStepIdx((prev) => (prev + 1) % STRATEGIC_APPROACH.length)
                  }
                  className="rounded-lg bg-[#0062C3] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0A3C6D]"
                >
                  Next Stage →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consolidated Why Choose Thozho + Industries + Our Promise */}
      <section className="border-t border-slate-200 bg-gradient-to-b from-[#F2F7FD] via-white to-[#F6F9FD] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0062C3]">
              Why Organizations Choose Thozho
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
              Built for clarity, reliability, and long-term partnership
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_CARDS.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all duration-150 hover:border-[#BFDBFA] hover:shadow-sm"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0062C3]" />
                  <h3 className="text-base font-bold text-slate-950">{card.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#4C4C4A]">{card.description}</p>
              </div>
            ))}
          </div>

          {/* Clickable Industries Strip */}
          <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-7 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0062C3]">
                  Industries We Serve
                </p>
                <h3 className="mt-1 text-xl font-bold text-slate-950">
                  Trusted across education, enterprises, institutions &amp; public services
                </h3>
              </div>
              <Link
                to="/industries"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0062C3] hover:text-[#0A3C6D]"
              >
                Explore Industries <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {INDUSTRIES_LIST.map((ind) => (
                <Link
                  key={ind.id}
                  to={`/industries#${ind.id}`}
                  className="rounded-lg border border-[#D6E6F7] bg-[#F2F7FD] px-3.5 py-2 text-sm font-semibold text-[#0A3C6D] transition-colors hover:border-[#0062C3] hover:bg-[#E2EEFB]"
                >
                  {ind.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Our Promise */}
          <div className="mt-10 rounded-2xl border border-[#BFDBFA] bg-gradient-to-r from-[#EEF5FD] via-white to-[#E6F0FA] p-8 shadow-2xs sm:p-10">
            <div className="flex items-start gap-4">
              <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E0EEFC] text-[#0062C3] sm:flex">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0062C3]">
                  Our Promise
                </p>
                <p className="mt-2 text-lg font-bold text-slate-950 sm:text-xl">
                  {ABOUT_CONTENT.promise[0]}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#4C4C4A] sm:text-base">
                  {ABOUT_CONTENT.promise[1]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
