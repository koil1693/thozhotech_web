import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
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
  CORE_VALUES,
  INDUSTRIES_LIST,
  SERVICES_LIST,
  STRATEGIC_APPROACH,
  type ServiceCategory,
  WHY_CHOOSE_US,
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

export function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-sky-100 bg-gradient-to-br from-sky-50/80 via-white to-amber-50/60">
        <div className="bg-arch-grid pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-sky-300/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-12 h-80 w-80 rounded-full bg-amber-300/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/90 px-3.5 py-1 text-xs font-semibold text-[#004A8F] shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              {COMPANY_INFO.name} · {COMPANY_INFO.brandTagline}
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              Technology That Works Alongside You —{' '}
              <span className="text-[#004A8F]">Your Digital Companion</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {ABOUT_CONTENT.introParagraphs[0]} Inspired by the Tamil word for friend or
              companion, we build practical, scalable, and human-centered solutions for startups,
              institutions, businesses, and governance teams.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/solutions"
                className="inline-flex items-center gap-2 rounded-lg bg-[#004A8F] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#003b73]"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4 text-amber-300" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-2xs transition-colors hover:border-sky-300 hover:bg-sky-50/40"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Core Philosophy Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-sky-200/90 bg-white/95 p-6 text-slate-900 shadow-xl shadow-sky-900/5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <HeartHandshake className="h-5 w-5 text-[#004A8F]" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Our Core Philosophy
                  </span>
                </div>
                <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-orange-700">
                  THOZHO
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                {ABOUT_CONTENT.philosophy.map((item, idx) => (
                  <div
                    key={item.title}
                    className={`rounded-xl border p-3.5 ${
                      idx === 0
                        ? 'border-sky-100 bg-sky-50/70'
                        : idx === 1
                          ? 'border-amber-200/80 bg-amber-50/70'
                          : 'border-emerald-200/80 bg-emerald-50/70'
                    }`}
                  >
                    <p className="text-sm font-bold text-slate-950">{item.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                <span className="font-medium text-slate-600">
                  Vision · Mission · Core Values
                </span>
                <Link
                  to="/about"
                  className="font-semibold text-[#004A8F] transition-colors hover:text-sky-700"
                >
                  Read About Us →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us & Vision/Mission Snapshot */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orange-600">
                About Us
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                Building technology that works alongside people, not above them
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                <p>{ABOUT_CONTENT.introParagraphs[1]}</p>
                <p>{ABOUT_CONTENT.introParagraphs[2]}</p>
              </div>
              <Link
                to="/about"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#004A8F] hover:text-sky-700"
              >
                Explore Vision, Mission &amp; Values
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="space-y-5 lg:col-span-6">
              <div className="rounded-2xl border border-sky-200/80 bg-gradient-to-br from-sky-50/70 to-white p-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#004A8F]">
                  Our Vision
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {ABOUT_CONTENT.vision}
                </p>
              </div>
              <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50/60 to-white p-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-orange-600">
                  Our Mission Highlights
                </p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {ABOUT_CONTENT.mission.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-slate-700 sm:text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services (10 Categories) */}
      <section className="border-y border-slate-200 bg-slate-50/70 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#004A8F]">
                Our Services
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                End-to-end digital capabilities tailored to your goals
              </h2>
            </div>
            <Link
              to="/solutions"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004A8F] hover:text-sky-700"
            >
              View All Service Details
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES_LIST.map((service) => {
              const Icon = SERVICE_ICONS[service.icon];
              return (
                <article
                  key={service.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:border-sky-200 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-orange-600">
                        {service.number}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-[#004A8F] ring-1 ring-sky-100">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-950">{service.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-600">{service.summary}</p>
                    <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4">
                      {service.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-slate-700 sm:text-sm">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600" />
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

      {/* Our Strategic Approach (6 Steps) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orange-600">
              Our Strategic Approach
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              From discovery to long-term scale
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {STRATEGIC_APPROACH.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-gradient-to-br from-sky-50/40 via-white to-amber-50/30 p-6 shadow-2xs"
              >
                <span className="inline-flex rounded-md bg-amber-50 px-2.5 py-1 font-mono text-xs font-bold text-orange-600 ring-1 ring-amber-200/80">
                  {item.step} · {item.title.toUpperCase()}
                </span>
                <h3 className="mt-3 text-lg font-bold text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us & Core Values & Industries */}
      <section className="border-t border-slate-200 bg-gradient-to-b from-sky-50/70 via-white to-amber-50/40 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-2xs lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#004A8F]">
                Why Choose Us
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-950">
                Why Choose Thozho Technologies?
              </h2>
              <ul className="mt-6 space-y-3">
                {WHY_CHOOSE_US.map((reason) => (
                  <li key={reason} className="flex items-center gap-3 text-sm font-medium text-slate-800">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-2xs lg:col-span-7">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orange-600">
                    Industries We Serve
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-950">
                    Empowering organizations across sectors
                  </h2>
                </div>
                <Link
                  to="/industries"
                  className="hidden text-sm font-semibold text-[#004A8F] hover:text-sky-700 sm:inline-flex sm:items-center sm:gap-1"
                >
                  Details <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {INDUSTRIES_LIST.map((ind) => (
                  <div
                    key={ind.id}
                    className="rounded-xl border border-sky-100 bg-sky-50/50 px-3.5 py-3 text-sm font-semibold text-slate-900"
                  >
                    {ind.name}
                  </div>
                ))}
              </div>

              <div className="mt-8 border-t border-slate-100 pt-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#004A8F]">
                  Our Core Values
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {CORE_VALUES.map((val) => (
                    <div key={val.title} className="rounded-lg bg-slate-50 p-3">
                      <p className="text-sm font-bold text-slate-950">{val.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {val.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Our Promise */}
          <div className="mt-12 rounded-2xl border border-amber-200/80 bg-gradient-to-r from-sky-50 via-white to-amber-50 p-8 shadow-2xs sm:p-10">
            <div className="flex items-start gap-4">
              <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-orange-600 sm:flex">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orange-600">
                  Our Promise
                </p>
                <p className="mt-2 text-lg font-bold text-slate-950 sm:text-xl">
                  {ABOUT_CONTENT.promise[0]}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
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
