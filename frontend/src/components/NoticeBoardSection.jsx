import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, ShieldCheck, Pin, Calendar } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { DEFAULT_NOTICES } from '../data/school';

const CATEGORIES = ['All', 'Admissions', 'Academic', 'Event', 'Holiday', 'General'];

export function NoticeBoardSection({ notices = [] }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const sectionRef = useRef(null);

  const items = notices.length > 0 ? notices : DEFAULT_NOTICES;
  const filtered =
    activeFilter === 'All'
      ? items
      : items.filter((n) => (n.category || 'General') === activeFilter);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.notices-ltr', {
        x: -44,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="notices"
      ref={sectionRef}
      className="relative bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="notices-ltr flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-academy-crimson">
                Announcements &amp; Circulars
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-academy-crimson">
                <span className="h-2 w-2 animate-pulse rounded-full bg-academy-crimson" />
                Live Notice Board
              </span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-academy-indigo sm:text-5xl">
              School Notice Board
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-academy-slate sm:text-base">
              Stay updated with official school announcements, admission schedules, transport
              updates, and circulars from M.S. Academy &amp; Hillwoods Network.
            </p>
          </div>

          <Link
            to="/admin"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-academy-indigo/15 bg-academy-alabaster px-4 py-2.5 text-xs font-bold text-academy-indigo shadow-sm transition-all hover:border-academy-gold hover:bg-academy-parchment"
          >
            <ShieldCheck className="h-4 w-4 text-academy-crimson" />
            Staff / Admin: Post Notice
          </Link>
        </div>

        {/* Category Filter Bar */}
        <div className="notices-ltr mt-10 flex flex-wrap items-center gap-2 border-b border-academy-indigo/10 pb-4">
          <div className="mr-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-academy-slate">
            <Filter className="h-3.5 w-3.5" />
            <span>Filter:</span>
          </div>
          {CATEGORIES.map((cat) => {
            const isSelected = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
                  isSelected
                    ? 'bg-academy-indigo text-academy-goldLight shadow-md'
                    : 'border border-academy-indigo/12 bg-white text-academy-slate hover:border-academy-gold hover:text-academy-indigo'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Notice Cards Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full rounded-2xl border border-academy-slateLight bg-academy-alabaster p-8 text-center text-sm text-academy-slate"
              >
                No active notices under &ldquo;{activeFilter}&rdquo; right now.
              </motion.div>
            ) : (
              filtered.map((notice, idx) => (
                <motion.article
                  key={notice._id || notice.title}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.28, delay: idx * 0.04 }}
                  whileHover={{ y: -5 }}
                  className={`flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-sm transition-shadow hover:shadow-xl ${
                    notice.isPinned
                      ? 'border-academy-crimson/40 ring-2 ring-academy-crimson/10'
                      : 'border-academy-indigo/10'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-academy-parchment px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-academy-indigo">
                        {notice.category || 'General'}
                      </span>
                      {notice.isPinned && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase text-academy-crimson">
                          <Pin className="h-3.5 w-3.5" />
                          Pinned
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-academy-indigo">
                      {notice.title}
                    </h3>
                    {notice.description && (
                      <p className="mt-2.5 text-sm leading-relaxed text-academy-slate">
                        {notice.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-academy-slateLight pt-3 text-xs font-semibold text-academy-slate">
                    <Calendar className="h-3.5 w-3.5 text-academy-gold" />
                    <span>
                      {notice.createdAt
                        ? new Date(notice.createdAt).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })
                        : 'Official Circular'}
                    </span>
                  </div>
                </motion.article>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
