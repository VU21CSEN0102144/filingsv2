import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal/LegalLayout";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = { title: "Refund Policy" };

export default function RefundPolicyPage() {
  return (
    <LegalLayout title="Refund Policy" updated="7 July 2026">
      <p>
        As our services involve professional time, document review and, in many cases, filings with
        government portals, our refund policy is as follows.
      </p>

      <h2>Before Work Begins</h2>
      <p>
        If you cancel a service before we have started work or made any filing on your behalf, you
        are eligible for a full refund of any fee already paid.
      </p>

      <h2>After Work Has Begun</h2>
      <p>
        Once our team has begun processing your request (document verification, preparation of
        filings, or submission to a government portal), fees paid are non-refundable, as they cover
        professional time and effort already expended.
      </p>

      <h2>Government Fees</h2>
      <p>
        Statutory fees, challans or duties paid directly to government departments on your behalf
        are non-refundable once paid, regardless of the outcome of your application.
      </p>

      <h2>Errors on Our Part</h2>
      <p>
        If a filing error occurs due to a mistake on our part, we will correct the filing at no
        additional professional charge, subject to the correction being permissible under applicable
        rules.
      </p>

      <h2>Requesting a Refund</h2>
      <p>
        To request a refund, please contact us at {SITE.email} or {SITE.phone} with your service
        details, and our team will review your request within a reasonable timeframe.
      </p>
    </LegalLayout>
  );
}
