import type { Metadata } from "next";
import { ShieldCheck, Clock3, Headset } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessSteps } from "@/components/ui/ProcessSteps";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { UploadForm } from "@/components/upload/UploadForm";
import { AcceptedDocuments } from "@/components/upload/AcceptedDocuments";
import { SecurityPanel } from "@/components/upload/SecurityPanel";
import { PROCESS_STEPS_UPLOAD } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Upload Documents",
  description:
    "Securely share your documents with THE FILINGS. 100% confidential, quick processing and expert support at every step.",
};

const HERO_HIGHLIGHTS = [
  { icon: ShieldCheck, label: "100% Secure & Confidential" },
  { icon: Clock3, label: "Quick Processing" },
  { icon: Headset, label: "Expert Support" },
];

export default function UploadDocumentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Upload Documents"
        title="Upload Your"
        goldWord="Documents Securely"
        description="Share your documents with confidence. We ensure complete security, confidentiality and a smooth compliance experience."
        image="/images/office-sign-closeup.png"
        imageAlt="THE FILINGS secure document handling"
        extra={
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            {HERO_HIGHLIGHTS.map((item) => (
              <span key={item.label} className="flex items-center gap-2 text-sm text-white/80">
                <item.icon className="h-4 w-4 text-gold-400" strokeWidth={1.75} />
                {item.label}
              </span>
            ))}
          </div>
        }
      />

      <section className="py-16 sm:py-24">
        <Container className="grid grid-cols-1 gap-8 lg:grid-cols-[1.6fr_1fr]">
          <UploadForm />
          <div className="flex flex-col gap-6">
            <AcceptedDocuments />
            <SecurityPanel />
          </div>
        </Container>
      </section>

      <section className="pb-16 sm:pb-24">
        <Container className="flex flex-col gap-14">
          <SectionHeading title="How It Works" />
          <ProcessSteps steps={PROCESS_STEPS_UPLOAD} />
        </Container>
      </section>

      <CtaBanner
        title="Need Help Uploading Documents?"
        description="Our experts are here to help you at every step."
      />
    </>
  );
}
