import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal/LegalLayout";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsAndConditionsPage() {
  return (
    <LegalLayout title="Terms & Conditions" updated="7 July 2026">
      <p>
        These Terms & Conditions govern your use of the THE FILINGS website and the compliance
        services we offer. By using our website or engaging our services, you agree to these terms.
      </p>

      <h2>Our Services</h2>
      <p>
        THE FILINGS provides tax and business compliance assistance including Income Tax filing,
        GST registration and returns, TDS returns, ROC filings, MSME and company registration, and
        accounting & bookkeeping. Services are provided based on the information and documents you
        share with us.
      </p>

      <h2>Client Responsibilities</h2>
      <ul>
        <li>You are responsible for providing accurate, complete and timely information and documents.</li>
        <li>Any delay or inaccuracy in filing arising from incomplete or incorrect information provided by you is not our liability.</li>
        <li>Statutory due dates and government processing timelines are outside our control.</li>
      </ul>

      <h2>Fees & Payments</h2>
      <p>
        Service fees, wherever applicable, will be communicated to you in advance. Work will
        commence only after confirmation of engagement.
      </p>

      <h2>Limitation of Liability</h2>
      <p>
        While we exercise due care and professional diligence, THE FILINGS shall not be liable for
        penalties, losses or damages arising from incorrect information supplied by the client,
        changes in government regulations, or delays caused by government portals/authorities.
      </p>

      <h2>Governing Law</h2>
      <p>
        These terms are governed by the laws of India, and courts in Hyderabad, Telangana shall have
        exclusive jurisdiction.
      </p>

      <h2>Contact Us</h2>
      <p>
        For questions about these Terms & Conditions, contact us at {SITE.email} or {SITE.phone}.
      </p>
    </LegalLayout>
  );
}
