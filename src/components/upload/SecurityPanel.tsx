import { ShieldCheck, Lock, CloudCog, UserCog, EyeOff } from "lucide-react";

const POINTS = [
  { icon: Lock, label: "Encrypted Data Transfer" },
  { icon: CloudCog, label: "Secure Cloud Storage" },
  { icon: UserCog, label: "Access Only by Experts" },
  { icon: EyeOff, label: "We Never Share Your Data" },
];

export function SecurityPanel() {
  return (
    <div className="rounded-2xl border border-gold-500/25 bg-navy-900 bg-navy-radial p-6 sm:p-8">
      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/40 text-gold-400">
        <ShieldCheck className="h-6 w-6" strokeWidth={1.75} />
      </span>
      <h3 className="mt-4 font-serif text-xl font-semibold text-gold-400">Your Security, Our Priority</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/60">
        We use industry-standard encryption and secure storage to keep your documents safe and confidential.
      </p>
      <ul className="mt-5 flex flex-col gap-3">
        {POINTS.map((point) => (
          <li key={point.label} className="flex items-center gap-2.5 text-sm text-white/80">
            <point.icon className="h-4 w-4 shrink-0 text-gold-400" strokeWidth={1.75} />
            {point.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
