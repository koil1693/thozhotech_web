import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface CtaBannerProps {
  title?: string;
  description?: string;
}

export function CtaBanner({
  title = 'Planning a high-trust platform or system modernization?',
  description = 'Tell us about your workflows, users, and compliance needs. We will respond with a practical architecture and delivery roadmap.',
}: CtaBannerProps) {
  return (
    <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-sky-200/90 bg-gradient-to-br from-sky-50 via-white to-amber-50/80 px-6 py-12 shadow-sm sm:px-12 sm:py-14">
          <div className="bg-bright-dots pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-amber-300/25 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orange-600">
                Your Digital Companion
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                {title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {description}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#004A8F] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#003b73]"
              >
                Start a Conversation
                <ArrowRight className="h-4 w-4 text-amber-300" />
              </Link>
              <Link
                to="/engineering"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-sky-300 hover:bg-sky-50/50"
              >
                Engineering Standards
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
