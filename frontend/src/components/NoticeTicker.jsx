import { Megaphone } from 'lucide-react';
import { DEFAULT_NOTICES } from '../data/school';

export function NoticeTicker({ notices = [] }) {
  const items = notices.length > 0 ? notices : DEFAULT_NOTICES;
  const doubled = [...items, ...items];

  return (
    <div className="marquee-pause relative overflow-hidden border-y border-academy-gold/30 bg-academy-indigo text-white">
      <div className="mx-auto flex max-w-7xl items-center">
        <div className="relative z-10 flex shrink-0 items-center gap-2 bg-academy-crimson px-4 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-md sm:px-5">
          <Megaphone className="h-4 w-4 text-academy-goldLight" />
          <span>Notice</span>
        </div>

        <div className="relative flex-1 overflow-hidden py-2.5">
          <div className="animate-marquee-ltr flex w-max items-center gap-10 whitespace-nowrap pr-10">
            {doubled.map((item, idx) => (
              <a
                key={`${item._id || item.title}-${idx}`}
                href="#academics"
                className="inline-flex items-center gap-2.5 text-xs font-semibold text-white/95 transition-colors hover:text-academy-goldLight sm:text-sm"
              >
                <span className="rounded-full bg-academy-gold/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-academy-goldLight">
                  {item.category || 'Update'}
                </span>
                <span>{item.title}</span>
                <span className="text-academy-gold">•</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
