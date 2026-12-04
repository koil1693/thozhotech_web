import { Link } from 'react-router-dom';
import { Mail, MapPin, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteContent';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="inline-block">
              <img
                src="/logo.jpg"
                alt={`${COMPANY_INFO.name} — ${COMPANY_INFO.brandTagline}`}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600">
              {COMPANY_INFO.subTagline}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1 text-xs font-semibold text-[#004A8F]">
              <ShieldCheck className="h-3.5 w-3.5 text-orange-500" />
              Audit-Ready Engineering · Web, Mobile & Cloud
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/solutions" className="transition-colors hover:text-[#004A8F]">
                  Solutions & Services
                </Link>
              </li>
              <li>
                <Link to="/industries" className="transition-colors hover:text-[#004A8F]">
                  Industries Served
                </Link>
              </li>
              <li>
                <Link to="/engineering" className="transition-colors hover:text-[#004A8F]">
                  Engineering Standards
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#004A8F]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#004A8F]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="font-medium text-slate-800 transition-colors hover:text-[#004A8F]"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                <span>{COMPANY_INFO.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {year} {COMPANY_INFO.name} ({COMPANY_INFO.domain}). All rights reserved.
          </p>
          <p className="font-mono text-slate-500">
            Secure · Auditable · Built for Production
          </p>
        </div>
      </div>
    </footer>
  );
}
