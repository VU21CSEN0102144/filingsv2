import { Clock } from "lucide-react";
import { SITE } from "@/lib/constants";

export function MapLocation() {
  return (
    <div>
      <h3 className="font-serif text-2xl font-semibold text-navy-900">Our Location</h3>
      <span className="mt-3 mb-6 block h-[3px] w-14 rounded-full bg-gold-500" />

      <a
        href={SITE.mapsLink}
        target="_blank"
        rel="noopener noreferrer"
        className="group block overflow-hidden rounded-2xl border border-navy-900/10 shadow-[0_4px_24px_-8px_rgba(10,23,48,0.1)]"
      >
        <div className="relative h-64 w-full sm:h-72">
          <iframe
            title="THE FILINGS location map"
            src={SITE.mapsEmbedSrc}
            className="h-full w-full grayscale-[15%] transition-all group-hover:grayscale-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </a>

      <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-navy-900 p-6 text-white sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500/40 text-gold-400">
            <Clock className="h-5 w-5" strokeWidth={1.75} />
          </span>
          <p className="font-serif text-lg font-semibold">Business Hours</p>
        </div>
        <div className="text-sm text-white/70 sm:text-right">
          <p>{SITE.hours.weekday}</p>
        </div>
      </div>
    </div>
  );
}
