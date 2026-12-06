import { Link } from 'react-router-dom';
import { ArrowUp, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteContent';

export function Footer() {
  const year = new Date().getFullYear();

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <footer className="border-t border-[#DCE9F7] bg-white text-[#4C4C4A]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src="/logo-mark.png"
                alt=""
                aria-hidden="true"
                width={36}
                height={46}
                className="h-11 w-auto object-contain"
              />
              <img
                src="/logo-wordmark.png"
                alt={`${COMPANY_INFO.name} — ${COMPANY_INFO.brandTagline}`}
                width={157}
                height={40}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#4C4C4A]">
              {COMPANY_INFO.subTagline}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#BFDBFA] bg-[#F2F7FD] px-3.5 py-1 text-xs font-semibold text-[#0A3C6D]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0062C3]" />
              {COMPANY_INFO.brandTagline} · Technology with a Human Touch
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="transition-colors hover:text-[#0062C3]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="transition-colors hover:text-[#0062C3]">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/industries" className="transition-colors hover:text-[#0062C3]">
                  Industries We Serve
                </Link>
              </li>
              <li>
                <Link to="/engineering" className="transition-colors hover:text-[#0062C3]">
                  Strategic Approach
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#0062C3]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#4C4C4A]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0A3C6D]" />
                <div>
                  {COMPANY_INFO.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0062C3]" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="font-medium text-slate-900 transition-colors hover:text-[#0062C3]"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {year} {COMPANY_INFO.name} ({COMPANY_INFO.domain}). All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="font-mono text-slate-500">
              {COMPANY_INFO.brandTagline} · Built with Trust
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-[#F4F8FD] px-2.5 py-1 font-medium text-[#0A3C6D] transition-colors hover:border-[#BFDBFA] hover:bg-[#EBF4FD]"
            >
              Top
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
