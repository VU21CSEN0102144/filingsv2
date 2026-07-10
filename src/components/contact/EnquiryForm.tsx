"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/lib/constants";

export function EnquiryForm() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    // Static demo site: submission is simulated locally and not sent anywhere.
    // See README for how to wire this up to a real backend on Vercel.
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      e.currentTarget.reset();
    }, 1200);
  }

  if (submitted) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 rounded-2xl border border-navy-900/10 bg-white px-6 py-16 text-center shadow-[0_4px_24px_-8px_rgba(10,23,48,0.1)]">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 text-green-600">
          <CheckCircle2 className="h-8 w-8" strokeWidth={1.75} />
        </span>
        <h3 className="font-serif text-2xl font-semibold text-navy-900">Enquiry Sent!</h3>
        <p className="max-w-sm text-sm leading-relaxed text-navy-900/60">
          Thanks for reaching out. One of our experts will get back to you shortly.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-2 text-sm font-semibold text-gold-600 hover:text-gold-700"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-navy-900/10 bg-white p-6 shadow-[0_4px_24px_-8px_rgba(10,23,48,0.1)] sm:p-8">
      <h3 className="font-serif text-2xl font-semibold text-navy-900">Send an Enquiry</h3>
      <span className="mt-3 mb-6 block h-[3px] w-14 rounded-full bg-gold-500" />
      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <input required type="text" placeholder="Full Name" className="form-input" />
          <input required type="tel" placeholder="Mobile Number" className="form-input" />
          <input required type="email" placeholder="Email Address" className="form-input" />
          <select required defaultValue="" className="form-input">
            <option value="" disabled>
              Select Service
            </option>
            {SERVICES.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
          </select>
        </div>
        <textarea required rows={4} placeholder="Your Message" className="form-input resize-none" />
        <button
          type="submit"
          disabled={submitting}
          className="flex items-center justify-center gap-2 rounded-lg bg-navy-900 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 disabled:opacity-60"
        >
          {submitting ? "Sending..." : "Send Enquiry"}
          {!submitting && <ArrowRight className="h-4 w-4" strokeWidth={2} />}
        </button>
      </form>
    </div>
  );
}
