import { CheckCircle2 } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { MISSION_VISION_VALUES } from "@/lib/constants";

export function MissionVisionValues() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {MISSION_VISION_VALUES.map((item) => (
        <div
          key={item.title}
          className="flex flex-col items-center gap-4 rounded-2xl border border-navy-900/10 bg-white p-8 text-center shadow-[0_4px_24px_-8px_rgba(10,23,48,0.1)]"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold-500/10 text-gold-600">
            <Icon name={item.icon} className="h-7 w-7" />
          </span>
          <h3 className="font-serif text-xl font-semibold text-navy-900">{item.title}</h3>
          {item.description && (
            <p className="text-sm leading-relaxed text-navy-900/60">{item.description}</p>
          )}
          {item.list && (
            <ul className="flex flex-col gap-2 self-stretch text-left">
              {item.list.map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm text-navy-900/70">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-600" strokeWidth={1.75} />
                  {point}
                </li>
              ))}
            </ul>
          )}
          <span className="mt-1 h-[2px] w-10 rounded-full bg-gold-500/50" />
        </div>
      ))}
    </div>
  );
}
