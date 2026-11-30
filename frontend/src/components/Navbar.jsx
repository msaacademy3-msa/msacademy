import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShieldCheck } from 'lucide-react';
import { SCHOOL_INFO } from '../data/school';

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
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
  const motto = settings?.motto || SCHOOL_INFO.motto;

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
          ? 'bg-academy-indigoDeep/95 backdrop-blur-md shadow-lg border-b border-white/10 py-3'
          : 'bg-academy-indigoDeep/65 backdrop-blur-sm border-b border-white/10 py-3.5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="group flex items-center gap-3 focus:outline-none">
          <motion.div
            whileHover={{ rotate: [0, -4, 4, 0] }}
            transition={{ duration: 0.45 }}
            className="relative h-11 w-11 overflow-hidden rounded-xl border border-academy-gold/80 bg-white shadow-md"
          >
            <img
              src={SCHOOL_INFO.images.logo}
              alt="M.S. Academy Crest Logo"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <div className="leading-tight">
            <span className="block font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
              {schoolName}
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-academy-goldLight/90">
              {motto}
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-bold uppercase tracking-[0.14em] text-white/85 transition-colors hover:text-academy-goldLight"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenAdmission}
            className="inline-flex items-center justify-center rounded-full bg-academy-crimson px-6 py-2.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-rose-700"
          >
            Apply Now
          </motion.button>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl p-2 text-white transition-colors hover:bg-white/15 lg:hidden"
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
            className="border-t border-white/10 bg-academy-indigoDeep/98 px-4 pb-6 pt-4 shadow-xl backdrop-blur-lg lg:hidden"
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-bold uppercase tracking-wider text-white/90 transition-colors hover:bg-white/10 hover:text-academy-goldLight"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 flex flex-col gap-2.5 border-t border-white/15 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAdmission();
                  }}
                  className="inline-flex w-full items-center justify-center rounded-full bg-academy-crimson px-4 py-3 text-sm font-bold text-white shadow-md"
                >
                  Apply Now
                </button>
                <Link
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-white/25 px-4 py-2.5 text-sm font-semibold text-white/90"
                >
                  <ShieldCheck className="h-4 w-4 text-academy-gold" />
                  Admin Panel
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
