import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, GraduationCap, ShieldCheck } from 'lucide-react';
import { SCHOOL_INFO } from '../data/school';

const NAV_LINKS = [
  { label: 'Branches', href: '#branches' },
  { label: 'Motto', href: '#motto' },
  { label: 'Academics', href: '#academics' },
  { label: 'Campus', href: '#campus' },
  { label: 'Activities', href: '#activities' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenAdmission, settings }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const schoolName = settings?.schoolName || SCHOOL_INFO.name;
  const rating = settings?.justdialRating || SCHOOL_INFO.justdialRating;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/92 backdrop-blur-md shadow-glass border-b border-academy-indigo/10 py-2.5'
          : 'bg-gradient-to-b from-academy-indigoDeep/88 via-academy-indigoDeep/45 to-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="group flex items-center gap-3 focus:outline-none">
          <motion.div
            whileHover={{ rotate: [0, -4, 4, 0] }}
            transition={{ duration: 0.45 }}
            className="relative h-11 w-11 overflow-hidden rounded-xl border-2 border-academy-gold bg-white shadow-md"
          >
            <img
              src={SCHOOL_INFO.images.logo}
              alt="M.S. Academy Crest Logo"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <div className="leading-tight">
            <span
              className={`block font-display text-xl font-bold tracking-tight transition-colors sm:text-2xl ${
                scrolled ? 'text-academy-indigo' : 'text-white'
              }`}
            >
              {schoolName}
            </span>
            <span
              className={`block text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                scrolled ? 'text-academy-slate' : 'text-academy-goldLight/90'
              }`}
            >
              Khukhundu • Deoria • {rating}★
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative text-sm font-semibold transition-colors hover:text-academy-gold ${
                scrolled ? 'text-academy-ink/85 hover:text-academy-indigo' : 'text-white/90'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/admin"
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all ${
              scrolled
                ? 'border-academy-indigo/20 text-academy-indigo hover:bg-academy-indigo/5'
                : 'border-white/25 text-white hover:bg-white/10'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5 text-academy-gold" />
            Admin Panel
          </Link>

          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenAdmission}
            className="inline-flex items-center gap-2 rounded-full bg-academy-gold px-5 py-2.5 text-sm font-bold text-academy-indigoDeep shadow-md transition-colors hover:bg-academy-goldLight"
          >
            <GraduationCap className="h-4 w-4" />
            Admissions
          </motion.button>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`inline-flex items-center justify-center rounded-xl p-2 transition-colors lg:hidden ${
            scrolled
              ? 'text-academy-indigo hover:bg-academy-indigo/10'
              : 'text-white hover:bg-white/15'
          }`}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="border-t border-academy-indigo/10 bg-white/98 px-4 pb-6 pt-4 shadow-xl backdrop-blur-lg lg:hidden"
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-base font-semibold text-academy-ink transition-colors hover:bg-academy-parchment hover:text-academy-indigo"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 flex flex-col gap-2.5 border-t border-academy-slateLight pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAdmission();
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-academy-indigo px-4 py-3 text-sm font-bold text-white shadow-md"
                >
                  <GraduationCap className="h-4 w-4 text-academy-gold" />
                  Apply for Admission
                </button>
                <Link
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-academy-indigo/20 px-4 py-2.5 text-sm font-semibold text-academy-indigo"
                >
                  <ShieldCheck className="h-4 w-4 text-academy-emerald" />
                  Open Admin Panel
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
