import { Hero } from "@/components/home/Hero";
import { Testimonials } from "@/components/home/Testimonials";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { ProcessSteps } from "@/components/ui/ProcessSteps";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { SERVICES, PROCESS_STEPS_HOME } from "@/lib/constants";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="py-16 sm:py-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="What We Offer"
            title="Our Services"
            description="Comprehensive compliance and business solutions, tailored to your needs."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-navy-950 bg-navy-radial py-16 sm:py-24">
        <Container className="flex flex-col gap-14">
          <SectionHeading eyebrow="Our Process" title="How It Works" dark />
          <ProcessSteps steps={PROCESS_STEPS_HOME} dark />
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Clients Love Us"
            title="What Our Clients Say"
            description="Real feedback from businesses and individuals we've helped stay compliant."
          />
          <Testimonials />
        </Container>
      </section>

      <CtaBanner
        title="Need help with your compliance?"
        description="Our experts are ready to help you."
      />
    </>
  );
}
