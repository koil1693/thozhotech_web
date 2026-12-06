import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Mail } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteContent';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/solutions', label: 'Services' },
  { to: '/industries', label: 'Industries' },
  { to: '/engineering', label: 'Approach' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-shadow duration-200 backdrop-blur-md ${
        scrolled
          ? 'border-[#D6E6F7] bg-white/95 shadow-sm shadow-[#0A3C6D]/5'
          : 'border-slate-200/80 bg-white/95'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2.5 rounded-lg transition-opacity hover:opacity-90"
          onClick={() => setMobileOpen(false)}
        >
          <img
            src="/logo-mark.png"
            alt=""
            aria-hidden="true"
            width={32}
            height={41}
            className="h-9 w-auto object-contain sm:h-10"
          />
          <img
            src="/logo-wordmark.png"
            alt={`${COMPANY_INFO.name} — ${COMPANY_INFO.brandTagline}`}
            width={142}
            height={36}
            className="h-8 w-auto object-contain sm:h-9"
          />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-[#EBF4FD] text-[#0A3C6D] ring-1 ring-[#BFDBFA]'
                    : 'text-[#4C4C4A] hover:bg-[#F4F8FD] hover:text-[#0A3C6D]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0062C3] px-4 py-2 text-sm font-semibold text-white shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0A3C6D] hover:shadow-md"
          >
            Contact Us
            <ArrowUpRight className="h-4 w-4 text-sky-200" />
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-[#4C4C4A] transition-colors hover:bg-[#F4F8FD] hover:text-[#0A3C6D] md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#EBF4FD] text-[#0A3C6D] ring-1 ring-[#BFDBFA]'
                      : 'text-[#4C4C4A] hover:bg-[#F4F8FD]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-semibold text-[#4C4C4A]"
              >
                <Mail className="h-4 w-4 text-[#0062C3]" />
                Email
              </a>
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0062C3] px-3 py-2.5 text-sm font-semibold text-white"
              >
                Contact Us
                <ArrowUpRight className="h-4 w-4 text-sky-200" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
