"use client";

import { useRef, useState, type DragEvent, type FormEvent } from "react";
import { UploadCloud, Lock, X, FileText, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/lib/constants";

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function UploadForm() {
  const [files, setFiles] = useState<File[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function addFiles(list: FileList | null) {
    if (!list) return;
    setFiles((prev) => [...prev, ...Array.from(list)]);
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragActive(false);
    addFiles(e.dataTransfer.files);
  }

  function removeFile(index: number) {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    // Static demo site: submission is simulated locally and not sent anywhere.
    // See README for how to wire this up to a real backend on Vercel.
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFiles([]);
      e.currentTarget.reset();
    }, 1200);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-navy-900/10 bg-white px-6 py-16 text-center shadow-[0_4px_24px_-8px_rgba(10,23,48,0.1)]">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 text-green-600">
          <CheckCircle2 className="h-8 w-8" strokeWidth={1.75} />
        </span>
        <h3 className="font-serif text-2xl font-semibold text-navy-900">Documents Received!</h3>
        <p className="max-w-sm text-sm leading-relaxed text-navy-900/60">
          Thank you for submitting your details. Our team will review your information and get in touch with you shortly.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-2 text-sm font-semibold text-gold-600 hover:text-gold-700"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-navy-900/10 bg-white p-6 shadow-[0_4px_24px_-8px_rgba(10,23,48,0.1)] sm:p-8">
      <h3 className="font-serif text-2xl font-semibold text-navy-900">Upload Information</h3>
      <form className="mt-6 flex flex-col gap-5" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field label="Full Name" required>
            <input required type="text" placeholder="Enter your full name" className="form-input" />
          </Field>
          <Field label="Mobile Number" required>
            <input required type="tel" placeholder="Enter your mobile number" className="form-input" />
          </Field>
          <Field label="Email Address" required>
            <input required type="email" placeholder="Enter your email address" className="form-input" />
          </Field>
          <Field label="PAN Number">
            <input type="text" placeholder="Enter your PAN number" className="form-input" />
          </Field>
        </div>

        <Field label="Select Service" required>
          <select required defaultValue="" className="form-input">
            <option value="" disabled>
              Select the service you need
            </option>
            {SERVICES.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Message (Optional)">
          <textarea
            rows={3}
            placeholder="Add any additional information..."
            className="form-input resize-none"
          />
        </Field>

        <Field label="Upload Documents" required>
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors ${
              dragActive ? "border-gold-500 bg-gold-500/5" : "border-navy-900/15 hover:border-gold-400"
            }`}
          >
            <UploadCloud className="h-8 w-8 text-navy-900/40" strokeWidth={1.5} />
            <p className="text-sm text-navy-900/70">
              Drag &amp; Drop your files here <br className="sm:hidden" /> or
            </p>
            <span className="rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white">
              Choose Files
            </span>
            <p className="text-xs text-navy-900/40">Supported formats: PDF, JPG, PNG (Max. 10MB each)</p>
            <input
              ref={inputRef}
              type="file"
              multiple
              className="hidden"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => addFiles(e.target.files)}
            />
          </div>
          {files.length > 0 && (
            <ul className="mt-3 flex flex-col gap-2">
              {files.map((file, i) => (
                <li
                  key={`${file.name}-${i}`}
                  className="flex items-center justify-between gap-3 rounded-lg border border-navy-900/10 bg-cream-50 px-3 py-2 text-sm"
                >
                  <span className="flex min-w-0 items-center gap-2 text-navy-900/80">
                    <FileText className="h-4 w-4 shrink-0 text-gold-600" strokeWidth={1.75} />
                    <span className="truncate">{file.name}</span>
                    <span className="shrink-0 text-xs text-navy-900/40">{formatSize(file.size)}</span>
                  </span>
                  <button
                    type="button"
                    aria-label={`Remove ${file.name}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFile(i);
                    }}
                    className="shrink-0 text-navy-900/40 hover:text-red-500"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Field>

        <button
          type="submit"
          disabled={submitting}
          className="mt-1 flex items-center justify-center gap-2 rounded-lg bg-gold-500 py-3.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-400 disabled:opacity-60"
        >
          <Lock className="h-4 w-4" strokeWidth={1.75} />
          {submitting ? "Submitting..." : "Submit Documents Securely"}
        </button>
        <p className="text-center text-xs text-navy-900/40">
          Your documents are securely emailed directly to our team. 100% confidential.
        </p>
      </form>
    </div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-navy-900">
        {label}
        {required && <span className="text-gold-600"> *</span>}
      </span>
      {children}
    </label>
  );
}
