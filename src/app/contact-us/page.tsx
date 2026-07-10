import type { Metadata } from "next";
import { MessageCircle, Phone, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { GetInTouch } from "@/components/contact/GetInTouch";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { MapLocation } from "@/components/contact/MapLocation";
import { WhyContactGrid } from "@/components/contact/WhyContactGrid";
import { whatsappLink } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with THE FILINGS for all your tax, GST and business compliance requirements. Visit us in Banjara Hills, Hyderabad, call, or WhatsApp our team.",
};

export default function ContactUsPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's"
        goldWord="Connect"
        description="Our experts are here to assist you with all your tax, GST and business compliance requirements."
        image="/images/building-hero-1.png"
        imageAlt="THE FILINGS office"
      />

      <section id="enquiry" className="py-16 sm:py-24">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <GetInTouch />
          <EnquiryForm />
          <MapLocation />
        </Container>
      </section>

      <section className="pb-16 sm:pb-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading title="Why Contact THE FILINGS?" />
          <WhyContactGrid />
        </Container>
      </section>

      <CtaBanner
        title="Need Immediate Assistance?"
        description="Our experts are ready to help you right away."
        actions={[
          { label: "Talk to Expert", href: "#enquiry", variant: "gold", icon: ArrowRight },
          { label: "WhatsApp Now", href: whatsappLink(), target: "_blank", variant: "outline-light", icon: MessageCircle },
          { label: "Call Now", href: "tel:+919030355777", variant: "outline-light", icon: Phone },
        ]}
      />
    </>
  );
}
