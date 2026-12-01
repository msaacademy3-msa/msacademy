import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Building2,
  CheckCircle2,
  Phone,
  Mail,
  School,
  Globe,
  ExternalLink,
} from 'lucide-react';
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
      className="relative bg-academy-parchment bg-facade-stripes py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-academy-indigo/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-academy-indigo">
            <Building2 className="h-3.5 w-3.5" />
            Our 3 School Branches in Deoria
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-academy-indigo sm:text-5xl">
            M. S. Academy &amp; Hillwoods Network
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-academy-slate sm:text-base">
            Led by our mother campus{' '}
            <a
              href="https://msacademy-ms.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-academy-indigo underline decoration-academy-indigo/40 underline-offset-4 hover:text-academy-crimson"
            >
              M. S. Academy (Musaila Khurd)
            </a>{' '}
            alongside our <strong>Hillwoods Academy</strong> branches at{' '}
            <a
              href="https://hillwoodacademy.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-academy-crimson underline decoration-academy-crimson/40 underline-offset-4 hover:text-academy-indigo"
            >
              C.C. Road
            </a>{' '}
            and{' '}
            <a
              href="https://hillwoodsacademy2.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-academy-crimson underline decoration-academy-crimson/40 underline-offset-4 hover:text-academy-indigo"
            >
              Saket Nagar
            </a>
            , Deoria.
          </p>
        </div>

        <div className="branches-grid mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {SCHOOL_BRANCHES.map((branch, idx) => (
            <motion.article
              key={branch.id}
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className="branch-card-ltr relative flex flex-col justify-between overflow-hidden rounded-3xl border border-academy-indigo/12 bg-white p-6 shadow-glass sm:p-7"
            >
              <div
                className="absolute inset-x-0 top-0 h-1.5"
                style={{ backgroundColor: branch.accent }}
              />

              <div>
                {/* Top badge + Branch number */}
                <div className="flex items-center justify-between gap-2 pt-1">
                  <motion.span
                    animate={{ y: [0, -3, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 3.4 + idx * 0.4,
                      ease: 'easeInOut',
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider ${branch.badgeClass}`}
                  >
                    <School className="h-3.5 w-3.5 shrink-0" />
                    {branch.badge}
                  </motion.span>
                  <span className="text-xs font-extrabold text-academy-indigo">
                    {branch.branchLabel}
                  </span>
                </div>

                {/* Branch Heading & Location */}
                <h3 className="mt-5 font-display text-3xl font-bold leading-tight text-academy-indigo">
                  {branch.name}
                </h3>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-academy-crimson">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  {branch.locationTag}
                </p>

                {/* Description */}
                <p className="mt-4 text-sm leading-relaxed text-academy-slate">
                  {branch.description}
                </p>

                {/* Highlighted Address Card */}
                <div className="mt-5 rounded-2xl border border-academy-indigo/10 bg-academy-parchment/80 p-3.5">
                  <p className="flex items-start gap-2.5 text-xs leading-relaxed text-academy-ink">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    <span>
                      <strong className="text-academy-indigo">Address:</strong> {branch.address}
                    </span>
                  </p>
                </div>

                {/* Key Features */}
                <div className="mt-6">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-academy-slate">
                    Key Features
                  </p>
                  <ul className="mt-3 space-y-2">
                    {branch.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2 text-xs font-medium text-academy-ink sm:text-[13px]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-academy-emerald" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contact & Helplines */}
                <div className="mt-6 border-t border-academy-slateLight pt-4">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-academy-slate">
                    Contact &amp; Helplines
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {branch.phones.map((num) => (
                      <a
                        key={num}
                        href={`tel:${num.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-academy-slateLight bg-academy-alabaster px-3 py-1.5 text-xs font-bold text-academy-indigo transition-colors hover:border-academy-indigo hover:bg-white"
                      >
                        <Phone className="h-3 w-3 text-academy-crimson" />
                        {num}
                      </a>
                    ))}
                  </div>
                  <a
                    href={`mailto:${branch.email}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-academy-slate hover:text-academy-indigo hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5 text-amber-600" />
                    {branch.email}
                  </a>
                  {branch.websiteUrl && (
                    <a
                      href={branch.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 flex items-center gap-1.5 text-xs font-bold text-academy-indigo hover:text-academy-crimson hover:underline"
                    >
                      <Globe className="h-3.5 w-3.5 text-academy-emerald" />
                      <span>
                        Visit Website:{' '}
                        {branch.websiteLabel ||
                          branch.websiteUrl.replace(/^https?:\/\/|\/$/g, '')}
                      </span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                {branch.websiteUrl && (
                  <a
                    href={branch.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-academy-indigo/20 bg-academy-parchment px-5 py-2.5 text-sm font-bold text-academy-indigo transition-colors hover:border-academy-indigo hover:bg-academy-indigo hover:text-white"
                  >
                    <Globe className="h-4 w-4" />
                    Visit Branch Website
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectBranchInquiry(branch.optionValue)}
                  className="inline-flex w-full items-center justify-center rounded-full bg-academy-crimson px-5 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-rose-700"
                >
                  Inquire for this Branch
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
