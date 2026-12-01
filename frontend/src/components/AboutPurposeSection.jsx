import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Flame, HeartHandshake, ArrowRight } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { MOTTO_PILLARS, SCHOOL_INFO } from '../data/school';

const PILLAR_ICONS = [ShieldCheck, Flame, HeartHandshake];

export function AboutPurposeSection({ onOpenAdmission }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-ltr', {
        x: -50,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-academy-parchment bg-architectural-grid py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Two-Column Editorial Split matching reference layout */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="about-ltr relative">
            <div className="overflow-hidden rounded-3xl border border-academy-indigo/15 bg-white p-2 shadow-crest">
              <img
                src={SCHOOL_INFO.images.campus}
                alt="M.S. Academy Campus Building in Musaila Khurd, Deoria"
                className="h-[300px] w-full rounded-2xl object-cover object-left sm:h-[400px]"
              />
            </div>

            {/* Floating Rating / Crest Badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
              className="absolute -bottom-5 right-5 flex items-center gap-3 rounded-2xl border-2 border-academy-gold bg-academy-indigoDeep px-5 py-3.5 text-white shadow-xl sm:right-8"
            >
              <img
                src={SCHOOL_INFO.images.logo}
                alt="M.S. Academy Crest"
                className="h-11 w-11 rounded-xl border border-academy-gold bg-white object-cover"
              />
              <div>
                <span className="block font-display text-2xl font-bold leading-none text-academy-goldLight">
                  {SCHOOL_INFO.justdialRating} ★
                </span>
                <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.15em] text-white/80">
                  Justdial Rated • Deoria
                </span>
              </div>
            </motion.div>
          </div>

          <div className="about-ltr pt-4 lg:pt-0">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-academy-crimson">
              Our Purpose
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-academy-indigo sm:text-5xl">
              Excellence isn&apos;t a slogan on our crest — it&apos;s the standard we teach to.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-academy-slate sm:text-lg">
              {SCHOOL_INFO.mission}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-academy-slate sm:text-base">
              With our founding mother branch in{' '}
              <a
                href="https://msacademy-ms.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-academy-indigo underline decoration-academy-indigo/40 underline-offset-4 hover:text-academy-crimson"
              >
                Musaila Khurd (Khukhundu)
              </a>{' '}
              and sister campuses at{' '}
              <a
                href="https://hillwoodacademy.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-academy-crimson underline decoration-academy-crimson/40 underline-offset-4 hover:text-academy-indigo"
              >
                Hillwoods Academy (C.C. Road)
              </a>{' '}
              and{' '}
              <a
                href="https://hillwoodsacademy2.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-academy-crimson underline decoration-academy-crimson/40 underline-offset-4 hover:text-academy-indigo"
              >
                Hillwoods Academy (Saket Nagar)
              </a>
              , families across rural and town Deoria receive dependable English-medium
              education rooted in <strong>Courage, Fortitude, and Patience</strong>.
            </p>

            <motion.button
              type="button"
              whileHover={{ x: 6 }}
              transition={{ type: 'spring', stiffness: 360 }}
              onClick={onOpenAdmission}
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-academy-crimson hover:underline sm:text-base"
            >
              Apply for Admission across any branch
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </div>
        </div>

        {/* Three Crest Motto Pillars */}
        <div id="motto" className="mt-20 grid gap-6 md:grid-cols-3">
          {MOTTO_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx];
            return (
              <motion.article
                key={pillar.title}
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="about-ltr group relative overflow-hidden rounded-3xl border border-academy-indigo/10 bg-white p-7 shadow-glass"
              >
                <div
                  className="absolute inset-x-0 top-0 h-1.5"
                  style={{ backgroundColor: pillar.color }}
                />
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 3.6 + idx * 0.4,
                    ease: 'easeInOut',
                  }}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm"
                  style={{ backgroundColor: pillar.badgeBg, color: pillar.color }}
                >
                  <Icon className="h-6 w-6" />
                </motion.div>
                <h3
                  className="mt-5 font-display text-3xl font-bold"
                  style={{ color: pillar.color }}
                >
                  {pillar.title}
                </h3>
                <p className="mt-1 text-sm font-bold text-academy-ink">{pillar.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-academy-slate">
                  {pillar.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
