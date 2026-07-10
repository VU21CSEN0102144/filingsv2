import { ArrowRight } from "lucide-react";
import { Icon } from "./Icon";
import type { Service } from "@/lib/constants";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="group flex flex-col items-center gap-4 rounded-2xl border border-navy-900/10 bg-white p-7 text-center shadow-[0_4px_24px_-8px_rgba(10,23,48,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/40 hover:shadow-[0_12px_32px_-8px_rgba(205,159,71,0.25)]">
      <span className="flex h-16 w-16 items-center justify-center rounded-xl bg-gold-500/10 text-gold-600">
        <Icon name={service.icon} className="h-7 w-7" />
      </span>
      <h3 className="font-serif text-lg font-semibold text-navy-900">{service.title}</h3>
      <p className="text-sm leading-relaxed text-navy-900/60">{service.shortDescription}</p>
      <a
        href="/services"
        className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 transition-colors group-hover:text-gold-600"
      >
        Learn More
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2} />
      </a>
    </div>
  );
}
