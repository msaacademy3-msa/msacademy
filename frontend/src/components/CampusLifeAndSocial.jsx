import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Youtube,
  Instagram,
  Facebook,
  Star,
  PlayCircle,
  ArrowUpRight,
  CalendarHeart,
} from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { DEFAULT_ACTIVITIES, SCHOOL_INFO } from '../data/school';

export function CampusLifeAndSocial({ activities = [], settings }) {
  const sectionRef = useRef(null);
  const items = activities.length > 0 ? activities : DEFAULT_ACTIVITIES;

  const links = {
    justdial: settings?.justdialUrl || SCHOOL_INFO.links.justdial,
    instagram: settings?.instagramUrl || SCHOOL_INFO.links.instagram,
    youtube: settings?.youtubeUrl || SCHOOL_INFO.links.youtube,
    facebook: settings?.facebookUrl || SCHOOL_INFO.links.facebook,
  };
  const rating = settings?.justdialRating || SCHOOL_INFO.justdialRating;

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
      gsap.from('.activity-card', {
        x: -44,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.activities-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [items.length]);

  return (
    <section
      id="activities"
      ref={sectionRef}
      className="relative bg-academy-alabaster bg-architectural-grid py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-academy-crimson/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-academy-crimson">
              <CalendarHeart className="h-3.5 w-3.5" />
              Student Life &amp; Celebrations
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-academy-indigo sm:text-5xl">
              Beyond Textbooks: Culture, Stage &amp; Joy
            </h2>
          </div>
          <a
            href={links.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-academy-indigo/20 bg-white px-5 py-2.5 text-sm font-bold text-academy-indigo shadow-sm transition-colors hover:bg-academy-indigo hover:text-white"
          >
            Watch Campus Videos
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="activities-grid mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <motion.a
              key={item._id || item.title}
              href={item.videoUrl || links.youtube}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -8 }}
              className="activity-card group flex flex-col justify-between rounded-3xl border border-academy-indigo/10 bg-white p-6 shadow-glass transition-shadow hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-academy-parchment px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-academy-indigo">
                    {item.category}
                  </span>
                  <PlayCircle className="h-5 w-5 text-academy-crimson transition-transform duration-300 group-hover:scale-110" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-academy-indigo group-hover:text-academy-crimson">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-academy-slate">
                  {item.description}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-academy-emerald">
                Watch Highlight
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </motion.a>
          ))}
        </div>

        {/* Social & Directory Links */}
        <div className="mt-14 rounded-3xl border border-academy-indigo/10 bg-white p-6 shadow-glass sm:p-8">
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
