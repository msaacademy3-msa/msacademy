import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, BookOpenCheck, ArrowRight, Bell, Pin } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { ACADEMIC_STAGES, DEFAULT_NOTICES } from '../data/school';

const ACCENT_MAP = {
  emerald: {
    badge: 'bg-emerald-50 text-academy-emerald border-emerald-200',
    dot: 'bg-academy-emerald',
    ring: 'from-academy-emerald to-emerald-700',
  },
  indigo: {
    badge: 'bg-indigo-50 text-academy-indigo border-indigo-200',
    dot: 'bg-academy-indigo',
    ring: 'from-academy-indigo to-academy-indigoSoft',
  },
  gold: {
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
    dot: 'bg-academy-gold',
    ring: 'from-amber-500 to-amber-700',
  },
  crimson: {
    badge: 'bg-rose-50 text-academy-crimson border-rose-200',
    dot: 'bg-academy-crimson',
    ring: 'from-academy-crimson to-rose-800',
  },
};

export function AcademicsSection({ onSelectGradeInquiry, notices = [] }) {
  const [activeId, setActiveId] = useState(ACADEMIC_STAGES[0].id);
  const sectionRef = useRef(null);

  const activeStage =
    ACADEMIC_STAGES.find((item) => item.id === activeId) ?? ACADEMIC_STAGES[0];
  const style = ACCENT_MAP[activeStage.accent];
  const noticeList = notices.length > 0 ? notices : DEFAULT_NOTICES;

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.academics-ltr', {
        x: -44,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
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
      id="academics"
      ref={sectionRef}
      className="relative bg-white bg-facade-stripes py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="academics-ltr flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-academy-emerald/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-academy-emerald">
              <BookOpenCheck className="h-3.5 w-3.5" />
              CBSE-Pattern Curriculum &amp; Live Notices
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-academy-indigo sm:text-5xl">
              Academic Wings &amp; Campus Notice Board
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-academy-slate sm:text-base">
            Structured English-medium academics paired with live announcements managed
            directly from the M.S. Academy Admin Panel.
          </p>
        </div>

        {/* Tab Selector */}
        <div
          role="tablist"
          aria-label="Academic Wings"
          className="academics-ltr mt-10 flex flex-wrap gap-2 rounded-2xl border border-academy-slateLight bg-academy-alabaster p-2"
        >
          {ACADEMIC_STAGES.map((stage) => {
            const isActive = stage.id === activeId;
            return (
              <button
                key={stage.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveId(stage.id)}
                className={`relative flex-1 min-w-[160px] rounded-xl px-4 py-3 text-left transition-colors ${
                  isActive ? 'text-white' : 'text-academy-ink/80 hover:text-academy-indigo'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-academic-tab"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-academy-indigo shadow-md"
                  />
                )}
                <span className="relative z-10 block text-sm font-bold">{stage.stage}</span>
                <span
                  className={`relative z-10 mt-0.5 block text-xs font-medium ${
                    isActive ? 'text-academy-goldLight' : 'text-academy-slate'
                  }`}
                >
                  {stage.grades}
                </span>
              </button>
            );
          })}
        </div>

        {/* Redesigned Split Layout: Active Academic Wing + Live Notice Board */}
        <div className="academics-ltr mt-6 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                initial={{ opacity: 0, x: -22 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 18 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="flex h-full flex-col justify-between rounded-3xl border border-academy-indigo/10 bg-academy-parchment p-7 shadow-glass sm:p-9"
              >
                <div>
                  <span
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wider ${style.badge}`}
                  >
                    <span className={`h-2 w-2 rounded-full ${style.dot}`} />
                    {activeStage.grades}
                  </span>

                  <h3 className="mt-4 font-display text-3xl font-bold text-academy-indigo sm:text-4xl">
                    {activeStage.stage}
                  </h3>
                  <p className="mt-1 text-base font-semibold text-academy-ink">
                    {activeStage.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-academy-slate sm:text-base">
                    {activeStage.description}
                  </p>

                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {activeStage.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2.5 rounded-xl border border-academy-indigo/10 bg-white px-3.5 py-2.5 text-sm font-semibold text-academy-ink"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-academy-emerald" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-academy-indigo/10 pt-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-academy-slate">
                    CBSE-Aligned English Medium • Khukhundu
                  </span>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03, x: 3 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() =>
                      onSelectGradeInquiry(`${activeStage.stage} (${activeStage.grades})`)
                    }
                    className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${style.ring} px-6 py-3 text-sm font-bold text-white shadow-md`}
                  >
                    Inquire for {activeStage.stage}
                    <ArrowRight className="h-4 w-4 text-academy-goldLight" />
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Live MongoDB Notice Board */}
          <div className="lg:col-span-4">
            <div className="flex h-full flex-col rounded-3xl border border-academy-indigo/15 bg-academy-indigoDeep p-6 text-white shadow-crest">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div className="flex items-center gap-2.5">
                  <motion.span
                    animate={{ rotate: [0, -10, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-academy-gold text-academy-indigoDeep"
                  >
                    <Bell className="h-4 w-4" />
                  </motion.span>
                  <div>
                    <h3 className="font-display text-2xl font-bold leading-none">
                      Notice Board
                    </h3>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-academy-goldLight">
                      Live School Circulars
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
                {noticeList.slice(0, 4).map((notice) => (
                  <motion.div
                    key={notice._id || notice.title}
                    whileHover={{ x: 4 }}
                    className="rounded-2xl border border-white/12 bg-white/[0.07] p-4 transition-colors hover:border-academy-gold/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-academy-gold/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-academy-goldLight">
                        {notice.category || 'General'}
                      </span>
                      {notice.isPinned && (
                        <Pin className="h-3.5 w-3.5 text-academy-gold" />
                      )}
                    </div>
                    <h4 className="mt-2 text-sm font-bold leading-snug text-white">
                      {notice.title}
                    </h4>
                    {notice.description && (
                      <p className="mt-1 text-xs leading-relaxed text-white/75">
                        {notice.description}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
