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
        description={`${COMPANY_INFO.name} builds simple, dependable digital systems that help organizations, schools, and growing businesses move faster with confidence.`}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Who We Are */}
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 text-base leading-relaxed text-[#4C4C4A] lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0062C3]">
                Why &ldquo;Thozho&rdquo;?
              </p>
              <h2 className="text-3xl font-bold text-slate-950">
                Technology that works beside your team, not above them
              </h2>
              {ABOUT_CONTENT.introParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-[#D6E6F7] bg-gradient-to-br from-[#F2F7FD] to-white p-7 shadow-2xs">
                <div className="flex items-center gap-2.5 text-[#0A3C6D]">
                  <Eye className="h-5 w-5 text-[#0062C3]" />
                  <h3 className="text-lg font-bold text-slate-950">Our Vision</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#4C4C4A] sm:text-base">
                  {ABOUT_CONTENT.vision}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-7 shadow-2xs">
                <div className="flex items-center gap-2.5 text-[#0062C3]">
                  <Target className="h-5 w-5" />
                  <h3 className="text-lg font-bold text-slate-950">Our Mission</h3>
                </div>
                <ul className="mt-4 space-y-3">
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

          {/* Core Philosophy */}
          <div className="mt-16">
            <div className="flex items-center gap-2.5">
              <HeartHandshake className="h-5 w-5 text-[#0062C3]" />
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0A3C6D]">
                Our Core Philosophy
              </p>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {ABOUT_CONTENT.philosophy.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#D6E6F7] bg-[#F6F9FD] p-6 shadow-2xs"
                >
                  <h3 className="text-lg font-bold text-slate-950">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4C4C4A]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Values */}
          <div className="mt-16">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0062C3]">
              Our Core Values
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
              How we work with every partner
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {CORE_VALUES.map((val) => (
                <div
                  key={val.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
                >
                  <h3 className="text-base font-bold text-[#0A3C6D]">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4C4C4A]">{val.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Our Promise */}
          <div className="mt-16 rounded-2xl border border-[#BFDBFA] bg-gradient-to-r from-[#EEF5FD] via-white to-[#E6F0FA] p-8 shadow-2xs">
            <div className="flex items-start gap-4">
              <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E0EEFC] text-[#0062C3] sm:flex">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0062C3]">
                  Our Promise
                </p>
                <p className="mt-2 text-lg font-bold text-slate-950">{ABOUT_CONTENT.promise[0]}</p>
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
