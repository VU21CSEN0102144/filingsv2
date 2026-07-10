import { Icon } from "./Icon";
import { cn } from "@/lib/utils";

export function StatsBar({
  stats,
  className,
}: {
  stats: { icon: string; value: string; label: string }[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-8 rounded-2xl bg-navy-900 px-8 py-8 sm:grid-cols-4",
        className
      )}
    >
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col items-center gap-2 text-center sm:flex-row sm:text-left">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500/40 text-gold-400">
            <Icon name={stat.icon} className="h-5 w-5" />
          </span>
          <div>
            <p className="font-serif text-2xl font-bold text-gold-400">{stat.value}</p>
            <p className="text-xs text-white/70 sm:text-sm">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
