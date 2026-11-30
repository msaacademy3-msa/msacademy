import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Star,
  ArrowRight,
  BookOpen,
  Sparkles,
  ChevronDown,
  Shield,
} from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { SCHOOL_INFO } from '../data/school';

export function HeroSection({ onOpenAdmission, settings }) {
  const heroRef = useRef(null);
  const bgImageRef = useRef(null);

  const schoolName = settings?.schoolName || SCHOOL_INFO.name;
  const curriculum = settings?.curriculum || SCHOOL_INFO.curriculum;
  const rating = settings?.justdialRating || SCHOOL_INFO.justdialRating;
  const bannerText = settings?.admissionBannerText || SCHOOL_INFO.admissionBannerText;

  useEffect(() => {
    if (prefersReducedMotion() || !heroRef.current) return;

    const ctx = gsap.context(() => {
      // Left-to-right staggered architectural reveal
      gsap.from('.hero-ltr', {
        x: -56,
        opacity: 0,
        duration: 0.9,
        stagger: 0.11,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-crest-card', {
        x: 56,
        opacity: 0,
        duration: 1.0,
        delay: 0.2,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      if (bgImageRef.current) {
        gsap.to(bgImageRef.current, {
          yPercent: 14,
          scale: 1.08,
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
      className="relative min-h-[94vh] overflow-hidden bg-academy-indigoDeep pt-28 pb-16 text-white sm:pt-32 lg:pb-24"
    >
      {/* Campus Building Background with Architectural Overlay */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          ref={bgImageRef}
          src={SCHOOL_INFO.images.campus}
          alt=""
          aria-hidden="true"
          className="h-full w-full scale-105 object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-academy-indigoDeep/96 via-academy-indigo/82 to-[#0E241C]/82" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_28%,rgba(245,183,0,0.20),transparent_48%)]" />
      </div>

      {/* Floating ambient glows */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -18, 0], x: [0, 14, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-28 right-[12%] h-64 w-64 rounded-full bg-academy-gold/10 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 16, 0], x: [0, -14, 0] }}
        transition={{ repeat: Infinity, duration: 9, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-16 left-[8%] h-72 w-72 rounded-full bg-academy-emerald/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column — Left-to-Right Entrance */}
        <div className="lg:col-span-7">
          <div className="hero-ltr mb-5 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-academy-gold/40 bg-white/10 px-4 py-1.5 backdrop-blur-md">
            <span className="inline-flex h-2 w-2 rounded-full bg-academy-emerald ring-4 ring-academy-emerald/25" />
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-academy-goldLight">
              {curriculum}
            </span>
          </div>

          <h1 className="hero-ltr font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[4.3rem]">
            Excellence Rooted in{' '}
            <span className="relative inline-block text-academy-gold">
              Musaila Khurd
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-gradient-to-r from-academy-emerald via-academy-gold to-academy-crimson"
              />
            </span>
            , Deoria.
          </h1>

          <p className="hero-ltr mt-5 inline-flex items-center gap-2 rounded-xl border border-academy-gold/30 bg-academy-gold/15 px-3.5 py-2 text-xs font-bold text-academy-goldLight sm:text-sm">
            <Sparkles className="h-4 w-4 text-academy-gold" />
            {bannerText}
          </p>

          <p className="hero-ltr mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {SCHOOL_INFO.mission}
          </p>

          {/* Floating Motto Chips */}
          <div className="hero-ltr mt-6 flex flex-wrap items-center gap-3 text-sm font-semibold">
            <motion.span
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 3.4, ease: 'easeInOut' }}
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-950/50 px-4 py-2 text-emerald-200 backdrop-blur-sm"
            >
              <Shield className="h-4 w-4 text-academy-emerald" />
              Courage
            </motion.span>
            <motion.span
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 3.8, delay: 0.4, ease: 'easeInOut' }}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-400/30 bg-rose-950/50 px-4 py-2 text-rose-200 backdrop-blur-sm"
            >
              <BookOpen className="h-4 w-4 text-academy-crimson" />
              Fortitude
            </motion.span>
            <motion.span
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 4.1, delay: 0.8, ease: 'easeInOut' }}
              className="inline-flex items-center gap-2 rounded-xl border border-amber-400/30 bg-amber-950/50 px-4 py-2 text-amber-200 backdrop-blur-sm"
            >
              <Star className="h-4 w-4 fill-academy-gold text-academy-gold" />
              Patience
            </motion.span>
          </div>

          <div className="hero-ltr mt-9 flex flex-wrap items-center gap-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.04, x: 4 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenAdmission}
              className="inline-flex items-center gap-2.5 rounded-full bg-academy-gold px-7 py-3.5 text-sm font-extrabold text-academy-indigoDeep shadow-xl shadow-black/25 transition-colors hover:bg-academy-goldLight sm:text-base"
            >
              Apply for Admission
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <motion.a
              href="#campus"
              whileHover={{ scale: 1.03, x: 3 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:text-base"
            >
              Explore Campus
            </motion.a>
          </div>

          <div className="hero-ltr mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-white/75 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-academy-gold" />
              {SCHOOL_INFO.shortAddress}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-academy-gold text-academy-gold" />
              {rating} / 5 Justdial Rating
            </span>
          </div>
        </div>

        {/* Right Column — Continuous Floating Showcase Card */}
        <div className="hero-crest-card lg:col-span-5">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut' }}
            className="relative rounded-3xl border border-white/25 bg-white/95 p-5 text-academy-ink shadow-crest backdrop-blur-xl sm:p-6"
          >
            {/* Floating Rating Pill */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="absolute -top-4 right-5 rounded-full border-2 border-white bg-academy-emerald px-3.5 py-1.5 text-xs font-extrabold text-white shadow-lg"
            >
              {rating} ★ Justdial Verified
            </motion.div>

            <div className="mb-4 flex items-center gap-3.5 border-b border-academy-slateLight pb-4">
              <img
                src={SCHOOL_INFO.images.logo}
                alt="M.S. Academy Official Crest"
                className="h-16 w-16 rounded-2xl border-2 border-academy-gold object-cover shadow-md"
              />
              <div>
                <span className="inline-block rounded-full bg-academy-crimson/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-academy-crimson">
                  Official School Crest
                </span>
                <h2 className="mt-0.5 font-display text-2xl font-bold text-academy-indigo">
                  {schoolName}
                </h2>
                <p className="text-xs font-medium text-academy-slate">
                  {settings?.motto || SCHOOL_INFO.motto}
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-academy-slateLight">
              <img
                src={SCHOOL_INFO.images.campus}
                alt="M.S. Academy Campus Building in Musaila Khurd, Deoria"
                className="h-52 w-full object-cover object-left sm:h-60"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-academy-indigoDeep/90 via-academy-indigoDeep/55 to-transparent p-4 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-academy-gold">
                  Khukhundu Campus • Deoria
                </p>
                <p className="mt-0.5 text-sm font-medium text-white/95">
                  Three-story architectural campus, green assembly lawn &amp; school van
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-xl bg-academy-parchment px-2 py-2.5">
                <p className="font-display text-lg font-bold text-academy-indigo">Nursery–XII</p>
                <p className="text-[11px] font-medium text-academy-slate">CBSE Pattern</p>
              </div>
              <div className="rounded-xl bg-emerald-50 px-2 py-2.5">
                <p className="font-display text-lg font-bold text-academy-emerald">English</p>
                <p className="text-[11px] font-medium text-academy-slate">Medium</p>
              </div>
              <div className="rounded-xl bg-amber-50 px-2 py-2.5">
                <p className="font-display text-lg font-bold text-amber-700">{rating} ★</p>
                <p className="text-[11px] font-medium text-academy-slate">Justdial</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#motto"
        aria-label="Scroll to motto and school stats"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/70 hover:text-academy-gold sm:inline-flex"
      >
        Scroll
        <ChevronDown className="h-4 w-4" />
      </motion.a>
    </section>
  );
}
