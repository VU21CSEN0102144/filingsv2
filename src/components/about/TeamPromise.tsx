import Image from "next/image";
import { ShieldCheck, UserRound } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function TeamPromise() {
  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <span className="text-xs font-semibold tracking-[0.2em] text-gold-600 uppercase">Our Team</span>
        <h2 className="mt-3 font-serif text-3xl leading-tight font-semibold text-navy-900 sm:text-4xl">
          Driven by Expertise.
          <br />
          Focused on You.
        </h2>
        <span className="mt-4 mb-5 block h-[3px] w-16 rounded-full bg-gold-500" />
        <p className="max-w-md text-base leading-relaxed text-navy-900/60">
          Our team of qualified professionals is committed to delivering accurate, reliable and timely compliance solutions with a personal touch.
        </p>
        <Button href="/contact-us" variant="dark" className="mt-6">
          <UserRound className="h-4 w-4" strokeWidth={1.75} />
          Talk to Our Expert
        </Button>
      </div>

      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl shadow-navy-900/10">
        <Image
          src="/images/building-hero-2.png"
          alt="THE FILINGS team at work"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/10 to-transparent" />
        <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-gold-500/30 bg-navy-950/80 p-4 backdrop-blur-sm">
          <span className="mb-1 block h-[2px] w-8 rounded-full bg-gold-500" />
          <p className="text-sm font-semibold text-gold-400">Our Promise</p>
          <p className="mt-1 flex items-start gap-2 text-xs leading-relaxed text-white/70">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" strokeWidth={1.75} />
            We handle your compliance so you can focus on your business growth.
          </p>
        </div>
      </div>
    </div>
  );
}
