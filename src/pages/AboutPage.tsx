import { Compass, Cpu, Shield, Users } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { COMPANY_INFO } from '../data/siteContent';

const VALUES = [
  {
    icon: Shield,
    title: 'Correctness Before Complexity',
    description:
      'Financial balances, user permissions, and institutional records must always be right. We prioritize sound data models and edge-case safety over unnecessary hype.',
  },
  {
    icon: Compass,
    title: 'Built for Real Operators',
    description:
      'Software succeeds when day-to-day teams actually enjoy using it—whether that means bilingual interfaces, clean workflows, or offline-ready mobile screens.',
  },
  {
    icon: Cpu,
    title: 'Modular, Ownable Systems',
    description:
      'We avoid black-box lock-in. Every platform is structured cleanly with documented APIs, versioned schemas, and containerized deployments.',
  },
  {
    icon: Users,
    title: 'Long-Term Engineering Partnership',
    description:
      'We work closely with founders, institutional leaders, and operations teams from initial architecture through launch, iteration, and support.',
  },
];

export function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About THOZHO Technologies"
        title="Practical software engineering rooted in accountability"
        description={`${COMPANY_INFO.name} (${COMPANY_INFO.domain}) builds dependable digital systems for organizations moving beyond manual workflows and fragmented legacy tools.`}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orange-600">
                Our Philosophy
              </p>
              <h2 className="mt-2 text-3xl font-bold text-slate-950">
                Bridging enterprise rigor with modern product agility
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Too many organizations are forced to choose between slow, overpriced legacy vendors
                and fragile custom builds that break under real operational rules.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                At {COMPANY_INFO.name}, we combine disciplined backend engineering—multi-tenant
                architecture, ledger accounting, Maker-Checker controls, and observability—with
                fast, accessible web and mobile experiences.
              </p>
            </div>

            <div className="rounded-2xl border border-sky-100 bg-sky-50/40 p-7 shadow-2xs lg:col-span-6">
              <h3 className="text-lg font-bold text-slate-950">How We Engage</h3>
              <ul className="mt-4 space-y-4 text-sm text-slate-600">
                <li className="border-b border-slate-200/70 pb-4">
                  <span className="block font-semibold text-slate-900">
                    End-to-End Product Delivery
                  </span>
                  Taking a new platform from domain modeling and UI design through production launch.
                </li>
                <li className="border-b border-slate-200/70 pb-4">
                  <span className="block font-semibold text-slate-900">
                    Legacy Modernization
                  </span>
                  Migrating aging desktop systems, spreadsheets, and manual records into unified web
                  and mobile ecosystems.
                </li>
                <li>
                  <span className="block font-semibold text-slate-900">
                    Architecture & Dedicated Engineering
                  </span>
                  Strengthening security, auditability, multi-tenancy, and telemetry for growing
                  software teams.
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/40 p-6 shadow-2xs"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-[#004A8F] ring-1 ring-sky-100">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-slate-950">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
