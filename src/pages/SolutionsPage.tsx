import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  CloudCog,
  GraduationCap,
  Landmark,
  RefreshCw,
  Smartphone,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { SOLUTIONS_LIST, type SolutionDetail } from '../data/siteContent';

const SOLUTION_ICONS: Record<SolutionDetail['icon'], typeof Landmark> = {
  landmark: Landmark,
  graduation: GraduationCap,
  refresh: RefreshCw,
  smartphone: Smartphone,
  cloud: CloudCog,
};

export function SolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions & Services"
        title="Software engineered around real operational workflows"
        description="We partner with organizations that need dependable platforms—combining strong backend domain modeling, clean user interfaces, and verifiable security controls."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {SOLUTIONS_LIST.map((solution, idx) => {
              const Icon = SOLUTION_ICONS[solution.icon];
              return (
                <article
                  key={solution.id}
                  className="grid gap-8 rounded-2xl border border-slate-200 bg-slate-50/40 p-7 shadow-2xs lg:grid-cols-12 lg:p-9"
                >
                  <div className="lg:col-span-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-[#004A8F] ring-1 ring-sky-100">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-orange-600">
                        0{idx + 1} · {solution.eyebrow}
                      </span>
                    </div>
                    <h2 className="mt-4 text-2xl font-bold text-slate-950">{solution.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {solution.description}
                    </p>
                    <p className="mt-4 rounded-lg border border-sky-100 bg-white px-3.5 py-2.5 text-xs text-slate-600">
                      <span className="font-semibold text-slate-900">Ideal for: </span>
                      {solution.idealFor}
                    </p>
                  </div>

                  <div className="flex flex-col justify-between border-t border-slate-200/70 pt-6 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                    <div>
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Typical Deliverables
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {solution.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4">
                      <Link
                        to={`/contact?topic=${encodeURIComponent(solution.title)}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004A8F] hover:text-sky-700"
                      >
                        Discuss {solution.title}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Need a tailored solution combining web, mobile, and backend workflows?"
        description="Share your operational challenges with us and we will outline a modular plan tailored to your team."
      />
    </>
  );
}
