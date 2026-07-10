import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal/LegalLayout";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = { title: "Disclaimer" };

export default function DisclaimerPage() {
  return (
    <LegalLayout title="Disclaimer" updated="7 July 2026">
      <p>
        The information provided on the THE FILINGS website is for general informational purposes
        only and does not constitute professional tax, legal or financial advice.
      </p>

      <h2>No Guarantee of Outcome</h2>
      <p>
        While we strive for accuracy and timeliness in every filing, government processing times,
        policy changes and portal availability are outside our control. We do not guarantee specific
        outcomes, approval timelines, or refund amounts from any government authority.
      </p>

      <h2>Not a Substitute for Professional Advice</h2>
      <p>
        Content on this website (including service descriptions, FAQs and blog-style information)
        should not be treated as a substitute for personalised advice from a qualified professional
        for your specific situation.
      </p>

      <h2>External Links</h2>
      <p>
        Our website may reference or link to government portals or third-party websites. We are not
        responsible for the content, accuracy or availability of any external websites.
      </p>

      <h2>Contact Us</h2>
      <p>
        If you have questions about this disclaimer, please contact us at {SITE.email} or{" "}
        {SITE.phone}.
      </p>
    </LegalLayout>
  );
}
