import { ArrowRight, CheckCircle2, FileCheck2, Clock3, Headset, Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";

const CHECKLIST = [
  "GSTR-1, GSTR-3B, GSTR-9 & more",
  "Input tax reconciliation",
  "Late fee and mismatch check",
  "Expert review before filing",
];

const WHAT_YOU_GET = [
  { icon: FileCheck2, title: "Accurate & Error-Free Filing", description: "No errors. No notices." },
  { icon: Clock3, title: "On-Time Compliance", description: "File on time, every time." },
  { icon: Headset, title: "Expert Support", description: "CA & tax experts by your side." },
  { icon: Lock, title: "Complete Confidentiality", description: "Your data is always secure." },
];

function GstIllustration() {
  return (
    <div className="relative flex h-64 w-full items-center justify-center sm:h-72">
      <div className="absolute h-48 w-48 rounded-full bg-gold-500/10 blur-2xl" />
      <div className="relative flex items-center">
        <div className="relative -mr-8 flex flex-col gap-1 rounded-t-md bg-white/90 px-4 pt-3 pb-8 shadow-lg">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="h-1.5 w-16 rounded-full bg-navy-900/15" />
          ))}
        </div>
        <div className="relative flex h-32 w-40 flex-col items-center justify-end rounded-lg border border-gold-500/40 bg-navy-800 pb-3 shadow-2xl">
          <span className="font-serif text-xl font-bold tracking-wide text-gold-400">GST</span>
        </div>
        <span className="absolute -right-3 -bottom-3 flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold-500 bg-navy-900 text-gold-400 shadow-lg">
          <CheckCircle2 className="h-6 w-6" strokeWidth={1.75} />
        </span>
      </div>
    </div>
  );
}

export function ServiceInFocus() {
  return (
    <div className="rounded-2xl border border-gold-500/20 bg-navy-900 bg-navy-radial p-8 sm:p-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-8">
        <div>
          <span className="text-xs font-semibold tracking-[0.2em] text-gold-400 uppercase">
            Service in Focus
          </span>
          <h3 className="mt-3 font-serif text-2xl font-semibold text-white sm:text-3xl">
            GST Return Filing
          </h3>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">
            We ensure accurate and timely GST return filing so you stay compliant and avoid penalties.
          </p>
          <ul className="mt-5 flex flex-col gap-2.5">
            {CHECKLIST.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm text-white/80">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-400" strokeWidth={1.75} />
                {item}
              </li>
            ))}
          </ul>
          <Button href="/contact-us" variant="gold" className="mt-6">
            Get Started
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Button>
        </div>

        <GstIllustration />

        <div>
          <h4 className="mb-4 text-xs font-semibold tracking-[0.2em] text-gold-400 uppercase">
            What You Get
          </h4>
          <ul className="flex flex-col gap-5">
            {WHAT_YOU_GET.map((item) => (
              <li key={item.title} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold-500/10 text-gold-400">
                  <item.icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="text-xs text-white/50">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
