import { Icon } from "@/components/ui/Icon";
import { WHY_CHOOSE_US } from "@/lib/constants";

export function WhyChooseGrid() {
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
      {WHY_CHOOSE_US.map((item) => (
        <div key={item.title} className="flex flex-col items-center gap-3 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold-500/10 text-gold-600">
            <Icon name={item.icon} className="h-6 w-6" />
          </span>
          <h3 className="font-serif text-[0.95rem] font-semibold text-navy-900">{item.title}</h3>
          <p className="text-xs leading-relaxed text-navy-900/55">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
