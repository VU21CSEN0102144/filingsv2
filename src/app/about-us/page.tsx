import type { Metadata } from "next";
import { Award, HandHeart, ShieldCheck, TrendingUp } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatsBar } from "@/components/ui/StatsBar";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { MissionVisionValues } from "@/components/about/MissionVisionValues";
import { WhyChooseGrid } from "@/components/about/WhyChooseGrid";
import { TeamPromise } from "@/components/about/TeamPromise";
import { STATS_ABOUT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "THE FILINGS is your trusted partner in compliance and growth - professional, ethical and result-driven tax and business compliance experts.",
};

const HERO_HIGHLIGHTS = [
  { icon: Award, label: "Professional Expertise" },
  { icon: HandHeart, label: "Client First Approach" },
  { icon: ShieldCheck, label: "Ethical & Transparent" },
  { icon: TrendingUp, label: "Result Driven" },
];

export default function AboutUsPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Your Trusted Partner in"
        goldWord="Compliance & Growth"
        description="At THE FILINGS, we simplify complex compliance processes so you can focus on what you do best - growing your business."
        image="/images/office-sign-closeup.png"
        imageAlt="THE FILINGS office signage"
        extra={
          <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
            {HERO_HIGHLIGHTS.map((item) => (
              <span key={item.label} className="flex items-center gap-2 text-xs text-white/80 sm:text-sm">
                <item.icon className="h-4 w-4 shrink-0 text-gold-400" strokeWidth={1.75} />
                {item.label}
              </span>
            ))}
          </div>
        }
      />

      <section className="py-16 sm:py-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading eyebrow="Our Foundation" title="Mission, Vision & Values" />
          <MissionVisionValues />
        </Container>
      </section>

      <section className="pb-16 sm:pb-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading eyebrow="Why Choose Us" title="Why Clients Choose THE FILINGS?" />
          <WhyChooseGrid />
        </Container>
      </section>

      <section className="pb-16 sm:pb-24">
        <Container>
          <StatsBar stats={STATS_ABOUT} />
        </Container>
      </section>

      <section className="pb-16 sm:pb-24">
        <Container>
          <TeamPromise />
        </Container>
      </section>

      <CtaBanner
        title="Need help with your compliance?"
        description="Our experts are ready to help you."
      />
    </>
  );
}
