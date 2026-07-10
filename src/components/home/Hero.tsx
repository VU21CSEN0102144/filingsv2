import Image from "next/image";
import { UploadCloud, UserRound } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { TrustBar } from "@/components/ui/TrustBar";

const HIGHLIGHTS = ["Income Tax", "GST", "TDS", "ROC", "MSME", "Company Registration", "Accounting"];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 bg-navy-radial pt-12 pb-10 sm:pt-16">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-8">
          <div>
            <span className="inline-flex items-center rounded-full border border-gold-500/40 px-4 py-1.5 text-xs font-semibold tracking-[0.15em] text-gold-400 uppercase">
              Your Compliance Partner
            </span>
            <h1 className="mt-5 font-serif text-4xl leading-[1.1] font-bold text-white sm:text-5xl lg:text-[3.4rem]">
              Smart Compliance.
              <br />
              <span className="text-gradient-gold">Simple Filing.</span>
            </h1>
            <p className="mt-5 flex flex-wrap gap-x-2 gap-y-1 text-sm font-medium text-white/80 sm:text-base">
              {HIGHLIGHTS.map((item, i) => (
                <span key={item} className="flex items-center gap-2">
                  {item}
                  {i < HIGHLIGHTS.length - 1 && <span className="text-gold-500">|</span>}
                </span>
              ))}
            </p>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/60">
              We provide end-to-end tax and business compliance solutions for individuals, professionals, startups and businesses.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/upload-documents" size="lg" variant="gold">
                <UploadCloud className="h-5 w-5" strokeWidth={1.75} />
                Upload Documents
              </Button>
              <Button href="/contact-us" size="lg" variant="outline-light">
                <UserRound className="h-5 w-5" strokeWidth={1.75} />
                Talk to Expert
              </Button>
            </div>
          </div>

          <div className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-2xl border border-gold-500/20 shadow-2xl shadow-black/40 lg:max-w-none">
            <Image
              src="/images/building-hero-1.png"
              alt="THE FILINGS office building"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-10 sm:mt-14">
          <TrustBar />
        </div>
      </Container>
    </section>
  );
}
