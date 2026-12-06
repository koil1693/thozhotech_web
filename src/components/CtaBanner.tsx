import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface CtaBannerProps {
  title?: string;
  description?: string;
}

export function CtaBanner({
  title = 'Planning a high-trust platform or system modernization?',
  description = 'Tell us about your workflows, users, and goals. We will respond with a practical architecture and delivery roadmap.',
}: CtaBannerProps) {
  return (
    <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[#BFDBFA] bg-gradient-to-br from-[#EEF5FD] via-white to-[#E6F0FA] px-6 py-12 shadow-sm sm:px-12 sm:py-14">
          <div className="bg-bright-dots pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#0062C3]/12 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0062C3]">
                Your Digital Companion
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                {title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4C4C4A] sm:text-base">
                {description}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0062C3] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0A3C6D]"
              >
                Start a Conversation
                <ArrowRight className="h-4 w-4 text-sky-200" />
              </Link>
              <Link
                to="/engineering"
                className="inline-flex items-center gap-2 rounded-lg border border-[#BFDBFA] bg-white px-5 py-3 text-sm font-semibold text-[#0A3C6D] transition-colors hover:bg-[#F2F7FD]"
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
