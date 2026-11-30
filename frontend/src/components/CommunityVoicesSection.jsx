import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Quote,
  Star,
  Instagram,
  Youtube,
  Facebook,
  ArrowUpRight,
} from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { SCHOOL_INFO } from '../data/school';

const LEADERSHIP_MESSAGES = [
  {
    badge: 'Director',
    quote:
      'Our vision for M.S. Academy is to deliver strong, value-rooted English-medium education right in Musaila Khurd and across our Hillwoods branches in Deoria—empowering every child to grow with Courage, Fortitude, and Patience.',
    name: 'Anand Srivastava (Sonu)',
    role: 'Director • M.S. Academy & Hillwoods Group',
    accent: 'bg-academy-indigo text-academy-goldLight',
  },
  {
    badge: 'Administrative',
    quote:
      'We are committed to disciplined campus operations, safe school transport, modern classroom infrastructure, and transparent communication with parents across every branch in Deoria.',
    name: 'Er. Anurag Shankar',
    role: 'Administrative Head • M.S. Academy',
    accent: 'bg-academy-emerald text-white',
  },
  {
    badge: 'Principal',
    quote:
      'In every classroom from Nursery to Senior classes, our dedicated teachers nurture curiosity, spoken English confidence, moral integrity, and consistent academic excellence.',
    name: 'Principal',
    role: 'Office of the Principal • M.S. Academy, Musaila Khurd',
    accent: 'bg-academy-crimson text-white',
  },
];

export function CommunityVoicesSection({ settings }) {
  const sectionRef = useRef(null);
  const rating = settings?.justdialRating || SCHOOL_INFO.justdialRating;

  const links = {
    justdial: settings?.justdialUrl || SCHOOL_INFO.links.justdial,
    instagram: settings?.instagramUrl || SCHOOL_INFO.links.instagram,
    youtube: settings?.youtubeUrl || SCHOOL_INFO.links.youtube,
    facebook: settings?.facebookUrl || SCHOOL_INFO.links.facebook,
  };

  const SOCIAL_CHANNELS = [
    {
      name: 'Justdial Verified',
      handle: `${rating}★ Rated • Deoria`,
      href: links.justdial,
      icon: Star,
      accent: 'bg-amber-500 text-white',
      cta: 'View Listing',
    },
    {
      name: 'Instagram',
      handle: '@msacademyy',
      href: links.instagram,
      icon: Instagram,
      accent: 'bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white',
      cta: 'Follow Updates',
    },
    {
      name: 'YouTube',
      handle: '@msacademyschool',
      href: links.youtube,
      icon: Youtube,
      accent: 'bg-academy-crimson text-white',
      cta: 'Watch Events',
    },
    {
      name: 'Facebook',
      handle: 'M.S. Academy Official',
      href: links.facebook,
      icon: Facebook,
      accent: 'bg-blue-600 text-white',
      cta: 'Visit Page',
    },
  ];

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.voice-ltr', {
        x: -44,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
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
      ref={sectionRef}
      className="relative bg-academy-alabaster bg-architectural-grid py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-academy-crimson">
            Leadership &amp; Vision
          </span>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-bold text-academy-indigo sm:text-5xl">
            Our Message
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {LEADERSHIP_MESSAGES.map((item) => (
            <motion.div
              key={item.name}
              whileHover={{ y: -8, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="voice-ltr flex h-full flex-col rounded-2xl border border-academy-indigo/10 bg-white p-8 shadow-sm transition-shadow hover:border-academy-gold/60 hover:shadow-xl"
            >
              <div className="flex items-center justify-between gap-2">
                <Quote className="h-7 w-7 text-academy-gold" strokeWidth={1.5} />
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider ${item.accent}`}
                >
                  {item.badge}
                </span>
              </div>
              <p className="mt-5 flex-1 text-[15px] leading-relaxed text-academy-slate">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="mt-6 border-t border-academy-indigo/10 pt-4">
                <p className="font-display text-xl font-bold text-academy-indigo">
                  {item.name}
                </p>
                <p className="mt-0.5 text-xs font-bold uppercase tracking-wider text-academy-slate">
                  {item.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Official Channels Strip */}
        <div className="voice-ltr mt-14 rounded-3xl border border-academy-indigo/10 bg-white p-6 shadow-glass sm:p-8">
          <div className="mb-6">
            <h3 className="font-display text-2xl font-bold text-academy-indigo sm:text-3xl">
              Official Directories &amp; Social Channels
            </h3>
            <p className="text-sm text-academy-slate">
              Connect with M.S. Academy across verified local &amp; social platforms.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SOCIAL_CHANNELS.map((channel) => {
              const Icon = channel.icon;
              return (
                <motion.a
                  key={channel.name}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, x: 2 }}
                  className="group flex items-center gap-4 rounded-2xl border border-academy-slateLight bg-academy-alabaster p-4 transition-colors hover:border-academy-indigo/30 hover:bg-white"
                >
                  <span
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-sm ${channel.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-academy-indigo">
                      {channel.name}
                    </p>
                    <p className="truncate text-xs text-academy-slate">{channel.handle}</p>
                    <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-academy-emerald group-hover:underline">
                      {channel.cta}
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
