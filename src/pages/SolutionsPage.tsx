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
  Megaphone,
  Palette,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { SERVICES_LIST, type ServiceCategory, WHY_CHOOSE_US } from '../data/siteContent';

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

export function SolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Comprehensive digital solutions built around your needs"
        description="From custom enterprise software and educational technology to cloud infrastructure, cybersecurity, UI/UX, and branding—we deliver end-to-end technology with a human touch."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {SERVICES_LIST.map((service) => {
              const Icon = SERVICE_ICONS[service.icon];
              return (
                <article
                  key={service.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/40 p-7 shadow-2xs"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-orange-600">
                        Service {service.number}
                      </span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-[#004A8F] ring-1 ring-sky-100">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>
                    <h2 className="mt-4 text-2xl font-bold text-slate-950">{service.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {service.summary}
                    </p>

                    <ul className="mt-5 grid gap-2.5 border-t border-slate-200/70 pt-5 sm:grid-cols-2">
                      {service.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <Link
                      to={`/contact?topic=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004A8F] hover:text-sky-700"
                    >
                      Inquire About {service.title}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Why Choose Us Strip */}
          <div className="mt-16 rounded-2xl border border-sky-200/80 bg-gradient-to-br from-sky-50/70 via-white to-amber-50/60 p-8 shadow-2xs">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orange-600">
              Why Choose Thozho Technologies?
            </p>
            <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_CHOOSE_US.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-white bg-white/90 px-4 py-3 text-sm font-semibold text-slate-800 shadow-2xs"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{item}</span>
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
