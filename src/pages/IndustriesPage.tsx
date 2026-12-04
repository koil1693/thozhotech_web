import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { INDUSTRIES_LIST } from '../data/siteContent';

export function IndustriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Industries Served"
        title="Domain depth across finance, institutions, and enterprise operations"
        description="Different sectors share a common need: reliable data integrity, clear approval hierarchies, and software that non-technical teams can adopt effortlessly."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {INDUSTRIES_LIST.map((industry) => (
              <article
                key={industry.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/40 p-7 shadow-2xs sm:p-8"
              >
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#004A8F]">
                    {industry.sector}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-950">{industry.headline}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {industry.description}
                  </p>

                  <div className="mt-6 space-y-5 border-t border-slate-200/70 pt-6">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Operational Challenges We Solve
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {industry.painPoints.map((point) => (
                          <li key={point} className="flex items-start gap-2.5 text-sm text-slate-600">
                            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        What We Deliver
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {industry.capabilities.map((cap) => (
                          <li key={cap} className="flex items-start gap-2.5 text-sm text-slate-800">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
