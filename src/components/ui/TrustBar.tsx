import { Icon } from "./Icon";
import { WHY_CHOOSE_US } from "@/lib/constants";

export function TrustBar() {
  return (
    <div className="rounded-2xl border border-gold-500/25 bg-white/[0.03] px-4 py-6 sm:px-8">
      <div className="grid grid-cols-2 gap-y-6 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
        {WHY_CHOOSE_US.map((item) => (
          <div key={item.title} className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500/40 text-gold-400">
              <Icon name={item.icon} className="h-5 w-5" />
            </span>
            <span className="text-sm font-medium text-white/85">{item.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
