import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  BookOpen,
  Layers,
  GraduationCap,
  Clock,
  Building2,
  CheckCircle2,
  Bus,
  Users,
} from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { ACADEMIC_STAGES, SCHOOL_INFO } from '../data/school';

const STANDARD_TABS = [
  { id: 'overview', label: 'School Overview', icon: Building2 },
  { id: 'curriculum', label: 'Curriculum & Subjects', icon: BookOpen },
  { id: 'levels', label: 'Levels of Schooling', icon: Layers },
  { id: 'admissions', label: 'Admission & Inclusivity', icon: GraduationCap },
  { id: 'hours', label: 'Hours & Operations', icon: Clock },
];

export function StandardsAndLevelsSection({ onSelectGradeInquiry, settings }) {
  const [activeTab, setActiveTab] = useState('overview');
  const sectionRef = useRef(null);
  const rating = settings?.justdialRating || SCHOOL_INFO.justdialRating;
  const officeHours = settings?.officeHours || SCHOOL_INFO.officeHours;

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.standards-ltr', {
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
      className="relative overflow-hidden bg-white py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-academy-gold/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header with 5-star Rating Badge matching reference */}
        <div className="standards-ltr flex flex-col items-center text-center">
          <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-academy-crimson">
            Musaila Khurd • Deoria, Uttar Pradesh
          </span>

          <div className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-academy-gold/45 bg-academy-parchment px-4 py-1.5 shadow-sm">
            <div className="flex items-center gap-0.5 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-500" />
              ))}
            </div>
            <span className="text-xs font-extrabold text-academy-indigo">
              {rating} / 5.0 Rating
            </span>
            <span className="text-xs text-academy-slate">· Trusted in Deoria</span>
          </div>

          <h2 className="mt-5 max-w-3xl font-display text-3xl font-bold leading-tight text-academy-indigo sm:text-5xl">
            Essential information &amp; academic standards at M.S. Academy
          </h2>
          <p className="mt-4 max-w-2xl text-sm text-academy-slate sm:text-lg">
            Everything you need to know about our CBSE-pattern English-medium curriculum,
            schooling wings, transparent admissions, and campus hours.
          </p>
        </div>

        {/* 5-Tab Institutional Standards Panel */}
        <div className="standards-ltr mt-12">
          <div className="flex flex-wrap items-center justify-center gap-2 border-b border-academy-indigo/10 pb-4">
            {STANDARD_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all ${
                    isActive
                      ? 'bg-academy-indigo text-academy-goldLight shadow-md'
                      : 'border border-academy-indigo/10 bg-academy-alabaster text-academy-slate hover:bg-academy-parchment hover:text-academy-indigo'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="mt-8">
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-8 rounded-3xl border border-academy-indigo/10 bg-academy-parchment/60 p-7 shadow-sm lg:grid-cols-3 lg:p-10"
                >
                  <div className="space-y-4 lg:col-span-2">
                    <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-academy-crimson">
                      <Building2 className="h-4 w-4" />
                      Institutional Overview
                    </span>
                    <h3 className="font-display text-3xl font-bold text-academy-indigo">
                      Bringing Quality CBSE English-Medium Education Home
                    </h3>
                    <p className="text-sm leading-relaxed text-academy-slate sm:text-base">
                      M.S. Academy (Musaila Khurd, Khukhundu) was founded to empower students
                      across rural and semi-urban Deoria with modern English-medium education
                      without needing to commute far away. Together with our two Hillwoods
                      Academy branches in Deoria town, we serve families from Nursery to Class XII.
                    </p>
                  </div>
                  <div className="flex flex-col justify-between rounded-2xl bg-academy-indigoDeep p-6 text-white">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-academy-goldLight">
                        At a Glance
                      </p>
                      <ul className="mt-4 space-y-3 text-sm">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-academy-emerald" />
                          3 Active Campuses in Deoria
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-academy-emerald" />
                          CBSE-Pattern English Medium
                        </li>
                        <li className="flex items-center gap-2">
                          <Bus className="h-4 w-4 text-academy-gold" />
                          Dedicated School Transport Vans
                        </li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'curriculum' && (
                <motion.div
                  key="curriculum"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-6 rounded-3xl border border-academy-indigo/10 bg-academy-parchment/60 p-7 sm:grid-cols-3 lg:p-10"
                >
                  {[
                    {
                      title: 'Academic Subjects',
                      desc: 'English, Hindi, Mathematics, Science, Social Studies, and Computer Fundamentals aligned to CBSE patterns.',
                    },
                    {
                      title: 'Creative Arts & Expression',
                      desc: 'Stage speaking, cultural dance, Independence Day & Navratri programs building student confidence.',
                    },
                    {
                      title: 'Physical Education & Tours',
                      desc: 'Daily assembly lawns, sports meets, and educational picnics for balanced growth.',
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-academy-indigo/10 bg-white p-6 shadow-sm"
                    >
                      <h4 className="font-display text-2xl font-bold text-academy-indigo">
                        {item.title}
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-academy-slate">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'levels' && (
                <motion.div
                  key="levels"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
                >
                  {ACADEMIC_STAGES.map((stage, i) => (
                    <div
                      key={stage.id}
                      className="flex flex-col justify-between rounded-2xl border border-academy-indigo/10 bg-academy-parchment/60 p-6"
                    >
                      <div>
                        <span className="text-xs font-extrabold text-academy-crimson">
                          0{i + 1} • {stage.grades}
                        </span>
                        <h4 className="mt-2 font-display text-2xl font-bold text-academy-indigo">
                          {stage.stage}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-academy-slate sm:text-sm">
                          {stage.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onSelectGradeInquiry(`${stage.stage} (${stage.grades})`)
                        }
                        className="mt-4 text-left text-xs font-bold text-academy-indigo underline underline-offset-4 hover:text-academy-crimson"
                      >
                        Inquire for this wing →
                      </button>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'admissions' && (
                <motion.div
                  key="admissions"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-3xl border border-academy-indigo/10 bg-academy-parchment/60 p-7 lg:p-10"
                >
                  <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                    <div className="max-w-2xl">
                      <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-academy-crimson">
                        <Users className="h-4 w-4" />
                        Fair &amp; Transparent Admissions
                      </span>
                      <h3 className="mt-2 font-display text-3xl font-bold text-academy-indigo">
                        Welcoming Students Across Rural &amp; Urban Deoria
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-academy-slate sm:text-base">
                        Parents can submit an online admission inquiry below or visit any of
                        our 3 campuses (
                        <a
                          href="https://msacademy-ms.vercel.app/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-academy-indigo underline decoration-academy-indigo/40 underline-offset-4 hover:text-academy-crimson"
                        >
                          Musaila Khurd
                        </a>
                        ,{' '}
                        <a
                          href="https://hillwoodacademy.vercel.app/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-academy-crimson underline decoration-academy-crimson/40 underline-offset-4 hover:text-academy-indigo"
                        >
                          C.C. Road Uma Nagar
                        </a>
                        , or{' '}
                        <a
                          href="https://hillwoodsacademy2.vercel.app/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-academy-crimson underline decoration-academy-crimson/40 underline-offset-4 hover:text-academy-indigo"
                        >
                          Saket Nagar
                        </a>
                        ) for registration, interaction, and transport route confirmation.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectGradeInquiry()}
                      className="shrink-0 rounded-full bg-academy-crimson px-7 py-3.5 text-sm font-bold text-white shadow-md hover:bg-rose-700"
                    >
                      Open Admission Form
                    </button>
                  </div>
                </motion.div>
              )}

              {activeTab === 'hours' && (
                <motion.div
                  key="hours"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-6 rounded-3xl border border-academy-indigo/10 bg-academy-parchment/60 p-7 sm:grid-cols-2 lg:p-10"
                >
                  <div className="rounded-2xl bg-white p-6 shadow-sm">
                    <p className="text-xs font-bold uppercase tracking-wider text-academy-crimson">
                      School &amp; Office Timings
                    </p>
                    <h4 className="mt-2 font-display text-2xl font-bold text-academy-indigo">
                      {officeHours}
                    </h4>
                    <p className="mt-2 text-sm text-academy-slate">
                      Administrative helpdesk is open for fee inquiries, admission forms, and
                      parent meetings throughout working days.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white p-6 shadow-sm">
                    <p className="text-xs font-bold uppercase tracking-wider text-academy-emerald">
                      Campus Transport Service
                    </p>
                    <h4 className="mt-2 font-display text-2xl font-bold text-academy-indigo">
                      Morning &amp; Afternoon Van Routes
                    </h4>
                    <p className="mt-2 text-sm text-academy-slate">
                      Dedicated school vans connect Musaila Khurd, Khukhundu, Bahadurpur, and
                      adjoining Deoria localities safely.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
