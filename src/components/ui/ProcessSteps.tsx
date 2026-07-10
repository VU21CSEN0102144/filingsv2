import { Icon } from "./Icon";

export type ProcessStep = {
  step: string;
  icon: string;
  title: string;
  description: string;
};

export function ProcessSteps({ steps, dark = false }: { steps: ProcessStep[]; dark?: boolean }) {
  return (
    <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:flex lg:items-start lg:justify-between lg:gap-4">
      {steps.map((step, i) => (
        <div key={step.step} className="relative flex flex-1 flex-col items-center text-center">
          {i < steps.length - 1 && (
            <span
              className="absolute top-8 left-1/2 hidden h-px w-full border-t border-dashed lg:block"
              style={{ borderColor: dark ? "rgba(205,159,71,0.4)" : "rgba(10,23,48,0.2)" }}
            />
          )}
          <span
            className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 ${
              dark ? "border-gold-500/60 bg-navy-900 text-gold-400" : "border-gold-500/50 bg-cream-50 text-gold-600"
            }`}
          >
            <Icon name={step.icon} className="h-6 w-6" />
          </span>
          <span className={`mt-3 text-xs font-bold tracking-widest ${dark ? "text-gold-400" : "text-gold-600"}`}>
            {step.step}
          </span>
          <h3 className={`mt-1 font-serif text-lg font-semibold ${dark ? "text-white" : "text-navy-900"}`}>
            {step.title}
          </h3>
          <p className={`mt-2 max-w-[15rem] text-sm leading-relaxed ${dark ? "text-white/60" : "text-navy-900/60"}`}>
            {step.description}
          </p>
        </div>
      ))}
    </div>
  );
}
