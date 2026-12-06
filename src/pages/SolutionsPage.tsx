import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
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
import { SERVICES_LIST, type ServiceCategory, WHY_CHOOSE_CARDS } from '../data/siteContent';
import { FAQ_ITEMS } from '../data/seoConfig';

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

const FILTER_GROUPS = [
  { id: 'all', label: 'All Services (10)' },
  {
    id: 'apps',
    label: 'Software, Web & Mobile',
    ids: ['software-development', 'web-development', 'mobile-development'],
  },
  {
    id: 'education',
    label: 'Education & Consulting',
    ids: ['edtech-solutions', 'digital-transformation'],
  },
  {
    id: 'infra',
    label: 'Cloud, Data & Security',
    ids: ['cloud-infrastructure', 'data-analytics', 'cybersecurity'],
  },
  {
    id: 'design',
    label: 'Design & Branding',
    ids: ['ui-ux-design', 'branding-digital-presence'],
  },
] as const;

export function SolutionsPage() {
  const [selectedGroup, setSelectedGroup] = useState<string>('all');
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      setSelectedGroup('all');
      const targetId = hash.slice(1);
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [hash]);

  const activeGroup = FILTER_GROUPS.find((g) => g.id === selectedGroup);
  const visibleServices =
    !activeGroup || activeGroup.id === 'all'
      ? SERVICES_LIST
      : SERVICES_LIST.filter((s) => (activeGroup.ids as readonly string[]).includes(s.id));

  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Practical digital services built around your operations"
        description="From custom enterprise software and campus platforms to cloud hosting, security, design, and analytics—every solution is crafted for everyday clarity and long-term reliability."
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Interactive Filter Pills */}
          <div
            className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-6"
            role="tablist"
            aria-label="Filter services by category"
          >
            {FILTER_GROUPS.map((group) => {
              const active = selectedGroup === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGroup(group.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? 'bg-[#0062C3] text-white shadow-xs'
                      : 'border border-slate-200 bg-[#F6F9FD] text-[#4C4C4A] hover:border-[#BFDBFA] hover:bg-[#EBF4FD] hover:text-[#0A3C6D]'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {visibleServices.map((service) => {
              const Icon = SERVICE_ICONS[service.icon];
              return (
                <article
                  key={service.id}
                  id={service.id}
                  className="scroll-mt-24 flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F9FBFE] p-7 shadow-2xs transition-all duration-200 hover:border-[#7AB8F5] hover:bg-white hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0062C3]">
                        Service {service.number}
                      </span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EBF4FD] text-[#0A3C6D] ring-1 ring-[#D6E6F7]">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>
                    <h2 className="mt-4 text-2xl font-bold text-slate-950">
                      {service.shortTitle}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#4C4C4A] sm:text-base">
                      {service.summary}
                    </p>

                    <ul className="mt-5 grid gap-2.5 border-t border-slate-200/70 pt-5 sm:grid-cols-2">
                      {service.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0062C3]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <Link
                      to={`/contact?topic=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0062C3] hover:text-[#0A3C6D]"
                    >
                      Inquire About {service.title}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Consolidated Why Choose Thozho Strip */}
          <div className="mt-16 rounded-2xl border border-[#BFDBFA] bg-gradient-to-br from-[#F2F7FD] via-white to-[#EBF4FD]/70 p-8 shadow-2xs">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0062C3]">
              Why Organizations Choose Thozho
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_CHOOSE_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="rounded-xl border border-white bg-white/95 p-4 shadow-2xs"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0062C3]" />
                    <h3 className="text-sm font-bold text-slate-950">{card.title}</h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4C4C4A]">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Frequently Asked Questions (aligned with FAQPage JSON-LD) */}
          <div className="mt-16 rounded-2xl border border-slate-200 bg-[#F9FBFE] p-8 shadow-2xs">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0062C3]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950">
              Common questions about our software, EdTech &amp; cloud services
            </h2>
            <div className="mt-6 divide-y divide-slate-200/80">
              {FAQ_ITEMS.map((faq) => (
                <details key={faq.question} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-slate-950 hover:text-[#0062C3] sm:text-base">
                    <span>{faq.question}</span>
                    <span className="shrink-0 font-mono text-lg text-[#0062C3] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#4C4C4A]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
