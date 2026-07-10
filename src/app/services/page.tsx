import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { ServiceInFocus } from "@/components/services/ServiceInFocus";
import { StatsBar } from "@/components/ui/StatsBar";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { SERVICES, STATS_SERVICES, FAQS, whatsappLink } from "@/lib/constants";
import { MessageCircle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore THE FILINGS' full range of compliance services - Income Tax, GST, TDS, ROC, MSME, Company Registration and Accounting & Bookkeeping.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Offer"
        title="Professional Services"
        goldWord="Built Around Your Business."
        description="From tax compliance to business registration and beyond, we provide end-to-end solutions tailored to your needs."
        image="/images/building-hero-2.png"
        imageAlt="THE FILINGS office building at night"
      />

      <section className="py-16 sm:py-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading eyebrow="Our Core Services" title="Explore Our Services" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-16 sm:pb-24">
        <Container>
          <ServiceInFocus />
        </Container>
      </section>

      <section className="pb-16 sm:pb-24">
        <Container>
          <StatsBar stats={STATS_SERVICES} />
        </Container>
      </section>

      <section className="pb-16 sm:pb-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Got Questions? We've Got Answers."
          />
          <FaqAccordion faqs={FAQS} />
        </Container>
      </section>

      <CtaBanner
        title="Need a Custom Compliance Solution?"
        description="Our experts are ready to help you every step of the way."
        actions={[
          { label: "Talk to an Expert", href: "/contact-us", variant: "gold", icon: ArrowRight },
          { label: "WhatsApp Us", href: whatsappLink(), target: "_blank", variant: "outline-light", icon: MessageCircle },
        ]}
      />
    </>
  );
}
