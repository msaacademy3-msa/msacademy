import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Building2, CheckCircle2, ArrowRight } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { SCHOOL_BRANCHES } from '../data/school';

export function BranchesSection({ onSelectBranchInquiry }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.branch-card-ltr', {
        x: -54,
        opacity: 0,
        duration: 0.85,
        stagger: 0.16,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.branches-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="branches"
      ref={sectionRef}
      className="relative bg-academy-alabaster bg-facade-stripes py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-academy-indigo/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-academy-indigo">
            <Building2 className="h-3.5 w-3.5" />
            Our 3 School Branches in Deoria
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-academy-indigo sm:text-5xl">
            One Family, Three Growing Campuses
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-academy-slate sm:text-base">
            Anchored by our founding mother campus <strong>M.S. Academy</strong> in Musaila
            Khurd (Khukhundu), our educational network extends across Deoria through{' '}
            <strong>Hillwoods Academy (C.C. Road)</strong> and{' '}
            <strong>Hillwoods Academy (Saket Nagar)</strong>.
          </p>
        </div>

        <div className="branches-grid mt-12 grid gap-6 lg:grid-cols-3">
          {SCHOOL_BRANCHES.map((branch, idx) => (
            <motion.article
              key={branch.id}
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className="branch-card-ltr relative flex flex-col justify-between overflow-hidden rounded-3xl border border-academy-indigo/12 bg-white p-7 shadow-glass"
            >
              <div
                className="absolute inset-x-0 top-0 h-1.5"
                style={{ backgroundColor: branch.accent }}
              />

              <div>
                <div className="flex items-center justify-between gap-2">
                  <motion.span
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 3.4 + idx * 0.4,
                      ease: 'easeInOut',
                    }}
                    className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider shadow-sm ${branch.badgeClass}`}
                  >
                    {branch.badge}
                  </motion.span>
                  <span className="font-display text-3xl font-bold text-academy-indigo/20">
                    {branch.order}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-3xl font-bold text-academy-indigo">
                  {branch.name}
                </h3>
                <p className="mt-0.5 text-sm font-bold text-academy-crimson">
                  {branch.subtitle}
                </p>

                <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-academy-slate sm:text-sm">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-academy-gold" />
                  <span>{branch.address}</span>
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-academy-slateLight pt-4">
                  {branch.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 text-xs font-semibold text-academy-ink sm:text-sm"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-academy-emerald" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <motion.button
                type="button"
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectBranchInquiry(branch.optionValue)}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-academy-indigo/20 bg-academy-parchment px-4 py-3 text-sm font-bold text-academy-indigo transition-colors hover:bg-academy-indigo hover:text-white"
              >
                Inquire for {branch.badge}
                <ArrowRight className="h-4 w-4 text-academy-gold" />
              </motion.button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
