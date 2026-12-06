import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Building2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { INDUSTRIES_LIST, STRATEGIC_APPROACH } from '../data/siteContent';

export function IndustriesPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.slice(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [hash]);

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
                id={industry.id}
                className="scroll-mt-24 group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F9FBFE] p-7 shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-[#7AB8F5] hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#0062C3]">
                      0{index + 1}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EBF4FD] text-[#0A3C6D] ring-1 ring-[#D6E6F7] transition-colors group-hover:bg-[#0062C3] group-hover:text-white">
                      <Building2 className="h-4 w-4" />
                    </span>
                  </div>
                  <h2 className="mt-4 text-xl font-bold text-slate-950 group-hover:text-[#0062C3]">
                    {industry.name}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4C4C4A]">
                    {industry.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0062C3] hover:text-[#0A3C6D]"
                  >
                    Discuss {industry.name} Solutions
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 rounded-2xl border border-[#D6E6F7] bg-gradient-to-br from-[#F2F7FD] via-white to-[#EBF4FD]/60 p-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0A3C6D]">
              Our Strategic Approach
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {STRATEGIC_APPROACH.map((item) => (
                <div key={item.step} className="rounded-xl border border-slate-200/80 bg-white p-4">
                  <span className="font-mono text-xs font-bold text-[#0062C3]">{item.step}</span>
                  <h3 className="mt-1 text-base font-bold text-slate-950">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4C4C4A]">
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
