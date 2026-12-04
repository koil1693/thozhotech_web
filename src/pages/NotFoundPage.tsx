import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <section className="bg-gradient-to-br from-sky-50/70 via-white to-amber-50/50 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orange-600">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-950 sm:text-4xl">
          The page you requested does not exist
        </h1>
        <p className="mt-4 text-base text-slate-600">
          The link may be outdated or mistyped. Return to the homepage to explore our capabilities.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#004A8F] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#003b73]"
        >
          <ArrowLeft className="h-4 w-4 text-amber-300" />
          Back to Home
        </Link>
      </div>
    </section>
  );
}
