import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { SCHOOL_INFO } from '../data/school';

export function Footer({ settings }) {
  const schoolName = settings?.schoolName || SCHOOL_INFO.name;
  const motto = settings?.motto || SCHOOL_INFO.motto;
  const address = settings?.address || SCHOOL_INFO.fullAddress;
  const email = settings?.email || SCHOOL_INFO.email;

  return (
    <footer className="relative overflow-hidden bg-academy-indigoDeep font-bold uppercase text-white">
      <div className="h-1.5 w-full bg-gradient-to-r from-academy-emerald via-academy-gold to-academy-crimson" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <img
                src={SCHOOL_INFO.images.logo}
                alt="M.S. Academy Crest"
                className="h-14 w-14 rounded-2xl border-2 border-academy-gold bg-white object-cover"
              />
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                  {schoolName}
                </h2>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-academy-goldLight">
                  {motto}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-xs font-bold leading-relaxed text-white/80 sm:text-sm">
              {SCHOOL_INFO.mission}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-academy-gold">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs font-bold text-white/85 sm:text-sm">
              <li>
                <a href="#branches" className="hover:text-academy-goldLight">
                  Our 3 Branches (Deoria)
                </a>
              </li>
              <li>
                <a href="#notices" className="hover:text-academy-goldLight">
                  School Notice Board
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-academy-goldLight">
                  About &amp; Purpose
                </a>
              </li>
              <li>
                <a href="#academics" className="hover:text-academy-goldLight">
                  Academics &amp; Standards
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-academy-goldLight">
                  Admissions &amp; Contact
                </a>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 font-bold text-academy-goldLight hover:underline"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Admin Panel Login
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-academy-gold">
              Campuses &amp; Contact
            </h3>
            <div className="mt-4 space-y-2.5 text-xs font-bold text-white/85 sm:text-sm">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-academy-gold" />
                <span>
                  <strong className="text-white">Mother Branch:</strong>{' '}
                  <a
                    href="https://msacademy-ms.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline decoration-academy-gold/60 underline-offset-4 hover:text-academy-goldLight"
                  >
                    {address}
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-academy-gold" />
                  </a>
                </span>
              </p>
              <p className="pl-6 text-xs font-bold text-white/80">
                <strong className="text-academy-goldLight">2nd Branch:</strong>{' '}
                <a
                  href="https://hillwoodacademy.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline decoration-academy-gold/60 underline-offset-4 hover:text-academy-goldLight"
                >
                  Hillwoods Academy, C.C. Road, Uma Nagar, Deoria
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-academy-gold" />
                </a>
              </p>
              <p className="pl-6 text-xs font-bold text-white/80">
                <strong className="text-academy-goldLight">3rd Branch:</strong>{' '}
                <a
                  href="https://hillwoodsacademy2.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline decoration-academy-gold/60 underline-offset-4 hover:text-academy-goldLight"
                >
                  Hillwoods Academy, Saket Nagar, Deoria
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-academy-gold" />
                </a>
              </p>
              <p className="flex items-center gap-2.5 pt-1">
                <Mail className="h-4 w-4 shrink-0 text-academy-gold" />
                <a href={`mailto:${email}`} className="hover:text-white">
                  {email}
                </a>
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
                { label: 'Justdial', href: settings?.justdialUrl || SCHOOL_INFO.links.justdial },
                { label: 'Instagram', href: settings?.instagramUrl || SCHOOL_INFO.links.instagram },
                { label: 'YouTube', href: settings?.youtubeUrl || SCHOOL_INFO.links.youtube },
                { label: 'Facebook', href: settings?.facebookUrl || SCHOOL_INFO.links.facebook },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/5 px-3 py-1.5 text-xs font-bold text-white/95 transition-colors hover:border-academy-gold hover:text-academy-goldLight"
                >
                  {s.label}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs font-bold uppercase text-white/75 lg:flex-row">
          <p className="text-center lg:text-left">
            © {new Date().getFullYear()} {schoolName}, Musaila Khurd (Khukhundu), Deoria.
          </p>

          <div className="inline-flex flex-col items-center gap-1 rounded-2xl border-2 border-academy-gold bg-white/5 px-5 py-2.5 text-center shadow-md sm:flex-row sm:gap-3">
            <span className="text-academy-goldLight">
              DEVELOPED BY ER NAMISH SRIVASTAVA
            </span>
            <span className="hidden text-white/40 sm:inline">|</span>
            <a
              href="mailto:SNAMISH44@GMAIL.COM"
              className="text-white underline decoration-academy-gold/60 underline-offset-4 hover:text-academy-goldLight"
            >
              SNAMISH44@GMAIL.COM
            </a>
          </div>

          <p className="text-center lg:text-right">
            CBSE-Pattern English Medium School • {motto}
          </p>
        </div>
      </div>
    </footer>
  );
}
