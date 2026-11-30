import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Flame, HeartHandshake } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { CAMPUS_STATS, MOTTO_PILLARS, SCHOOL_INFO } from '../data/school';

const PILLAR_ICONS = [ShieldCheck, Flame, HeartHandshake];

export function StatsAndMotto() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Left-to-right stat strip reveal
      gsap.from('.stat-box', {
        x: -40,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.stats-bar',
          start: 'top 86%',
          once: true,
        },
      });

      const counters = gsap.utils.toArray('.stat-counter');
      counters.forEach((el) => {
        const target = parseFloat(el.dataset.target || '0');
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const suffix = el.dataset.suffix || '';
        const counterObj = { val: 0 };

        gsap.to(counterObj, {
          val: target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${counterObj.val.toFixed(decimals)}${suffix}`;
          },
        });
      });

      // Left-to-right staggered pillar cards
      gsap.from('.motto-card', {
        x: -55,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.motto-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="motto"
      ref={sectionRef}
      className="relative bg-academy-parchment bg-architectural-grid py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Stat Bar */}
        <div className="stats-bar mb-16 grid grid-cols-2 gap-4 rounded-3xl border border-academy-indigo/10 bg-white p-6 shadow-glass sm:grid-cols-4 sm:gap-6 sm:p-8">
          {CAMPUS_STATS.map((stat) => (
            <div
              key={stat.label}
              className="stat-box border-l-2 border-academy-gold/70 pl-4 first:border-l-0 first:pl-0 sm:first:border-l-2 sm:first:pl-4"
            >
              <div
                className="stat-counter font-display text-3xl font-bold text-academy-indigo sm:text-4xl"
                data-target={stat.value}
                data-decimals={stat.decimals}
                data-suffix={stat.suffix}
              >
                {stat.value.toFixed(stat.decimals)}
                {stat.suffix}
              </div>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-academy-slate sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Motto Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-academy-indigo/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-academy-indigo">
            Our Crest Philosophy
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-academy-indigo sm:text-5xl">
            {SCHOOL_INFO.motto}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-academy-slate sm:text-lg">
            Inscribed directly on the M.S. Academy shield, these three virtues guide our
            classrooms, morning assemblies, and student character across Musaila Khurd and
            Khukhundu.
          </p>
        </div>

        {/* Motto Pillars with Subtle Floating Badges */}
        <div className="motto-grid mt-12 grid gap-6 md:grid-cols-3">
          {MOTTO_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx];
            return (
              <motion.article
                key={pillar.title}
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="motto-card group relative overflow-hidden rounded-3xl border border-academy-indigo/10 bg-white p-7 shadow-glass"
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
