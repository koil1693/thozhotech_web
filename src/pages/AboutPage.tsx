import { CheckCircle2, Eye, HeartHandshake, Sparkles, Target } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { ABOUT_CONTENT, COMPANY_INFO, CORE_VALUES } from '../data/siteContent';

export function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Thozho Technologies — Your Digital Companion"
        description={`${COMPANY_INFO.name} builds practical, scalable, and human-centered digital solutions that help people, institutions, and businesses grow with confidence.`}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Who We Are */}
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 text-base leading-relaxed text-slate-600 lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orange-600">
                Who We Are
              </p>
              <h2 className="text-3xl font-bold text-slate-950">
                Technology that works alongside people, not above them
              </h2>
              {ABOUT_CONTENT.introParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-sky-200/80 bg-gradient-to-br from-sky-50/70 to-white p-7 shadow-2xs">
                <div className="flex items-center gap-2.5 text-[#004A8F]">
                  <Eye className="h-5 w-5" />
                  <h3 className="text-lg font-bold text-slate-950">Our Vision</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {ABOUT_CONTENT.vision}
                </p>
              </div>

              <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50/70 to-white p-7 shadow-2xs">
                <div className="flex items-center gap-2.5 text-orange-600">
                  <Target className="h-5 w-5" />
                  <h3 className="text-lg font-bold text-slate-950">Our Mission</h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {ABOUT_CONTENT.mission.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Core Philosophy */}
          <div className="mt-16">
            <div className="flex items-center gap-2.5">
              <HeartHandshake className="h-5 w-5 text-[#004A8F]" />
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#004A8F]">
                Our Core Philosophy
              </p>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {ABOUT_CONTENT.philosophy.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 shadow-2xs"
                >
                  <h3 className="text-lg font-bold text-slate-950">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Values */}
          <div className="mt-16">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orange-600">
              Our Core Values
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
              Principles that guide every partnership
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {CORE_VALUES.map((val) => (
                <div
                  key={val.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
                >
                  <h3 className="text-base font-bold text-[#004A8F]">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{val.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Our Promise */}
          <div className="mt-16 rounded-2xl border border-sky-200/80 bg-gradient-to-r from-sky-50 via-white to-amber-50 p-8 shadow-2xs">
            <div className="flex items-start gap-4">
              <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-[#004A8F] sm:flex">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orange-600">
                  Our Promise
                </p>
                <p className="mt-2 text-lg font-bold text-slate-950">{ABOUT_CONTENT.promise[0]}</p>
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
