import { Link } from 'react-router-dom';
import { ArrowRight, Building2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { INDUSTRIES_LIST, STRATEGIC_APPROACH } from '../data/siteContent';

export function IndustriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Industries We Serve"
        title="Practical digital solutions across diverse sectors"
        description="Whether you lead a school, public-sector team, healthcare facility, growing SME, or enterprise organization, we tailor solutions around how your people actually work."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES_LIST.map((industry, index) => (
              <article
                key={industry.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/40 p-7 shadow-2xs transition-all hover:border-sky-200 hover:bg-white hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-orange-600">
                      0{index + 1}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-50 text-[#004A8F] ring-1 ring-sky-100">
                      <Building2 className="h-4 w-4" />
                    </span>
                  </div>
                  <h2 className="mt-4 text-xl font-bold text-slate-950">{industry.name}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {industry.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#004A8F] hover:text-sky-700"
                  >
                    Discuss Your Needs
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 rounded-2xl border border-slate-200 bg-gradient-to-br from-sky-50/60 via-white to-amber-50/50 p-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#004A8F]">
              Our Strategic Approach
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {STRATEGIC_APPROACH.map((item) => (
                <div key={item.step} className="rounded-xl border border-slate-200/80 bg-white p-4">
                  <span className="font-mono text-xs font-bold text-orange-600">{item.step}</span>
                  <h3 className="mt-1 text-base font-bold text-slate-950">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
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
