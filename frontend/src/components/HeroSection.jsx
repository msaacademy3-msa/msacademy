import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown, ShieldCheck, Sparkles } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { SCHOOL_INFO } from '../data/school';

export function HeroSection({ onOpenAdmission, settings }) {
  const heroRef = useRef(null);
  const bgImageRef = useRef(null);

  const schoolName = settings?.schoolName || SCHOOL_INFO.name;

  useEffect(() => {
    if (prefersReducedMotion() || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-ltr', {
        x: -56,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      if (bgImageRef.current) {
        gsap.to(bgImageRef.current, {
          yPercent: 12,
          scale: 1.07,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-academy-indigoDeep pt-20 text-white"
    >
      {/* Full-bleed M.S. Academy Campus Building */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          ref={bgImageRef}
          src={SCHOOL_INFO.images.campus}
          alt="M.S. Academy Campus Building in Musaila Khurd, Deoria"
          className="h-full w-full scale-105 object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#121629]/92 via-[#121629]/68 to-[#121629]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121629]/80 via-transparent to-[#121629]/45" />
      </div>

      {/* Floating Admin Panel Pill (top-right inside hero) */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
        className="absolute top-24 right-4 z-20 hidden sm:right-8 sm:block"
      >
        <Link
          to="/admin"
          className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white/95 backdrop-blur-md transition-colors hover:border-academy-gold hover:bg-white/20"
        >
          <ShieldCheck className="h-3.5 w-3.5 text-academy-goldLight" />
          Admin Panel
        </Link>
      </motion.div>

      {/* Left-aligned Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="hero-ltr mb-5 inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.26em] text-academy-goldLight/95 sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 text-academy-gold" />
            <span>Musaila Khurd, Deoria • CBSE English Medium</span>
          </div>

          <h1 className="hero-ltr font-display text-5xl font-bold leading-[1.03] tracking-tight text-white sm:text-7xl lg:text-[5rem]">
            Dedicated to{' '}
            <span className="italic text-[#F6D58E]">excellence,</span>
            <br />
            in Musaila Khurd.
          </h1>

          <p className="hero-ltr mt-6 max-w-xl text-sm leading-relaxed text-white/85 sm:text-lg">
            {schoolName} is a CBSE-based English Medium School in Deoria educating students
            from Nursery to Class XII — guided by Courage, Fortitude, and Patience across 3
            prominent branches.
          </p>

          <div className="hero-ltr mt-9 flex flex-wrap items-center gap-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.04, x: 3 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenAdmission}
              className="inline-flex items-center justify-center rounded-full bg-academy-crimson px-7 py-3.5 text-sm font-bold text-white shadow-xl transition-colors hover:bg-rose-700 sm:text-base"
            >
              Begin Admission
            </motion.button>

            <motion.a
              href="#branches"
              whileHover={{ scale: 1.03, x: 3 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center rounded-full border border-white/35 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:text-base"
            >
              Discover {schoolName}
            </motion.a>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Chevron */}
      <motion.a
        href="#branches"
        aria-label="Scroll down to school branches"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 rounded-full p-2 text-white/80 hover:text-academy-goldLight"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.a>
    </section>
  );
}
