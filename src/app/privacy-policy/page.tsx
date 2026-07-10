import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal/LegalLayout";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated="7 July 2026">
      <p>
        THE FILINGS (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) respects your privacy and is committed to
        protecting the personal and financial information you share with us while availing our tax,
        GST, ROC and business compliance services.
      </p>

      <h2>Information We Collect</h2>
      <p>We may collect the following information when you use our website or services:</p>
      <ul>
        <li>Name, mobile number, email address and PAN details</li>
        <li>Documents you upload for filing or compliance purposes (e.g. PAN, Aadhaar, GST, bank statements)</li>
        <li>Enquiry and message details submitted through our contact forms</li>
      </ul>

      <h2>How We Use Your Information</h2>
      <p>
        Information collected is used solely to provide the services you request - such as filing
        returns, registrations, verification and client communication - and to respond to your
        enquiries. We do not sell or rent your personal information to third parties.
      </p>

      <h2>Data Security</h2>
      <p>
        We use reasonable administrative and technical safeguards to protect your documents and
        personal information. Access to uploaded documents is restricted to authorised team members
        involved in processing your request.
      </p>

      <h2>Third-Party Services</h2>
      <p>
        Where we use third-party tools (such as secure file storage, email or communication
        providers) to deliver our services, those providers are bound by their own privacy and
        security practices.
      </p>

      <h2>Your Rights</h2>
      <p>
        You may request access to, correction of, or deletion of your personal information held by
        us by contacting us at {SITE.email}.
      </p>

      <h2>Contact Us</h2>
      <p>
        For any questions about this Privacy Policy, please contact us at {SITE.email} or{" "}
        {SITE.phone}.
      </p>
    </LegalLayout>
  );
}
