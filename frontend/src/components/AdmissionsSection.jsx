import { useEffect, useRef } from 'react';
import { MapPin, Mail, ExternalLink, Clock, Phone, GraduationCap } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { SCHOOL_INFO } from '../data/school';
import { AdmissionFormFields } from './AdmissionFormFields';

export function AdmissionsSection({ selectedGrade, selectedBranch, settings }) {
  const sectionRef = useRef(null);

  const address = settings?.address || SCHOOL_INFO.fullAddress;
  const email = settings?.email || SCHOOL_INFO.email;
  const phone = settings?.phone || SCHOOL_INFO.phone;
  const officeHours = settings?.officeHours || SCHOOL_INFO.officeHours;
  const justdialUrl = settings?.justdialUrl || SCHOOL_INFO.links.justdial;
  const rating = settings?.justdialRating || SCHOOL_INFO.justdialRating;

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-ltr', {
        x: -48,
        opacity: 0,
        duration: 0.8,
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
    <section id="contact" ref={sectionRef} className="relative bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="contact-ltr lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-academy-indigo/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-academy-indigo">
              <GraduationCap className="h-3.5 w-3.5" />
              Admissions &amp; Campus Visit
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-academy-indigo sm:text-5xl">
              Begin Your Child&apos;s Journey at {settings?.schoolName || SCHOOL_INFO.name}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-academy-slate sm:text-base">
              Submit your inquiry online to reach our campus office directly, or visit
              Musaila Khurd, Khukhundu to meet faculty and tour the campus.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4 rounded-2xl border border-academy-slateLight bg-academy-parchment p-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-academy-indigo text-academy-gold">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-academy-indigo">
                    Campus Address
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-academy-ink">{address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-academy-slateLight bg-academy-parchment p-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-academy-emerald text-white">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-academy-indigo">
                    Official Email
                  </p>
                  <a
                    href={`mailto:${email}`}
                    className="mt-0.5 block text-sm font-semibold text-academy-indigo hover:underline"
                  >
                    {email}
                  </a>
                </div>
              </div>

              {phone && (
                <div className="flex items-start gap-4 rounded-2xl border border-academy-slateLight bg-academy-parchment p-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-academy-crimson text-white">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-academy-indigo">
                      Campus Phone
                    </p>
                    <a
                      href={`tel:${phone}`}
                      className="mt-0.5 block text-sm font-semibold text-academy-indigo hover:underline"
                    >
                      {phone}
                    </a>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-4 rounded-2xl border border-academy-slateLight bg-academy-parchment p-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-academy-gold text-academy-indigoDeep">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-academy-indigo">
                    Office Hours &amp; Justdial
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-academy-ink">{officeHours}</p>
                  <a
                    href={justdialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-bold text-academy-crimson hover:underline"
                  >
                    Open Justdial Listing ({rating}★)
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-ltr lg:col-span-7">
            <div className="rounded-3xl border border-academy-indigo/12 bg-academy-alabaster p-6 shadow-glass sm:p-9">
              <div className="mb-6 flex items-center justify-between border-b border-academy-slateLight pb-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-academy-indigo sm:text-3xl">
                    Admission Inquiry Form
                  </h3>
                  <p className="text-xs text-academy-slate sm:text-sm">
                    Nursery, L.K.G., U.K.G. &amp; Classes I – XII • Saved directly to school portal
                  </p>
                </div>
                <img
                  src={SCHOOL_INFO.images.logo}
                  alt="M.S. Academy Emblem"
                  className="hidden h-12 w-12 rounded-xl border border-academy-gold object-cover sm:block"
                />
              </div>

              <AdmissionFormFields
                defaultGrade={selectedGrade}
                defaultBranch={selectedBranch}
                settings={settings}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
