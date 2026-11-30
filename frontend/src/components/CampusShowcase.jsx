import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Bus, Trees, Sparkles, BookOpen, Award } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { CAMPUS_FACILITIES, SCHOOL_INFO } from '../data/school';

const FACILITY_ICONS = [Building2, Bus, Trees, Sparkles, BookOpen, Award];

const CAMPUS_HOTSPOTS = [
  {
    id: 'facade',
    label: 'Three-Story Academic Block',
    detail: 'Symmetrical sunlit classrooms in crisp white & architectural slate.',
    x: '28%',
    y: '34%',
  },
  {
    id: 'lawn',
    label: 'Green Assembly Lawn',
    detail: 'Spacious campus gardens for morning assembly & student sports.',
    x: '46%',
    y: '80%',
  },
  {
    id: 'transport',
    label: 'M.S. Academy School Van',
    detail: 'Dedicated yellow transport serving Khukhundu & nearby villages.',
    x: '91%',
    y: '71%',
  },
];

export function CampusShowcase() {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const [activeSpot, setActiveSpot] = useState(CAMPUS_HOTSPOTS[0]);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { x: -48, opacity: 0.4, scale: 0.96 },
          {
            x: 0,
            opacity: 1,
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: frameRef.current,
              start: 'top 88%',
              end: 'top 40%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from('.facility-card', {
        x: -44,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.facilities-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="campus"
      ref={sectionRef}
      className="relative overflow-hidden bg-academy-indigoDeep py-16 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(14,138,70,0.22),transparent_42%),radial-gradient(circle_at_85%_80%,rgba(245,183,0,0.14),transparent_42%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-academy-gold/40 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.16em] text-academy-goldLight">
            Campus &amp; Infrastructure
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">
            Designed for Calm, Disciplined Learning
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
            Inspired directly by our Musaila Khurd campus — white architectural pillars,
            expansive green grounds, and safe yellow school transport. Click the markers below to
            explore campus highlights.
          </p>
        </div>

        {/* Interactive Campus Frame */}
        <div
          ref={frameRef}
          className="mt-10 overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-2 shadow-2xl"
        >
          <div className="relative overflow-hidden rounded-2xl">
            <img
              src={SCHOOL_INFO.images.campus}
              alt="M.S. Academy Campus Building, Green Lawn, and School Transport"
              className="h-[270px] w-full object-cover object-center sm:h-[420px] lg:h-[500px]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-academy-indigoDeep/75 via-transparent to-transparent" />

            {CAMPUS_HOTSPOTS.map((spot) => {
              const selected = spot.id === activeSpot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveSpot(spot)}
                  style={{ left: spot.x, top: spot.y }}
                  aria-label={spot.label}
                  className={`group absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-1.5 transition-transform ${
                    selected ? 'scale-110' : 'hover:scale-110'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full border-2 border-white shadow-lg ${
                      selected
                        ? 'bg-academy-gold text-academy-indigoDeep'
                        : 'bg-academy-indigo text-white'
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full bg-current" />
                  </span>
                </button>
              );
            })}

            <motion.div
              key={activeSpot.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.22 }}
              className="bottom-4 left-4 right-4 rounded-2xl border border-white/20 bg-academy-indigoDeep/90 p-4 backdrop-blur-md sm:absolute sm:max-w-md"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-academy-gold">
                Campus Highlight
              </p>
              <h3 className="mt-0.5 font-display text-xl font-bold text-white">
                {activeSpot.label}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-white/85 sm:text-sm">
                {activeSpot.detail}
              </p>
            </motion.div>
          </div>
        </div>

        {/* 6-Card Facilities Grid */}
        <div className="facilities-grid mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAMPUS_FACILITIES.map((item, idx) => {
            const Icon = FACILITY_ICONS[idx % FACILITY_ICONS.length];
            return (
              <motion.div
                key={item.id}
                whileHover={{ y: -6 }}
                className="facility-card rounded-2xl border border-white/12 bg-white/[0.06] p-6 backdrop-blur-sm transition-colors hover:border-academy-gold/45 hover:bg-white/[0.1]"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-sm"
                    style={{ backgroundColor: item.accentColor }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-academy-goldLight">
                    {item.category}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
