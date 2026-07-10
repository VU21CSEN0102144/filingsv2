"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function FaqAccordion({ faqs }: { faqs: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  const mid = Math.ceil(faqs.length / 2);
  const columns = [faqs.slice(0, mid), faqs.slice(mid)];

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
      {columns.map((column, colIndex) => (
        <div key={colIndex} className="flex flex-col gap-4">
          {column.map((faq, i) => {
            const globalIndex = colIndex * mid + i;
            const isOpen = open === globalIndex;
            return (
              <div
                key={faq.question}
                className="rounded-xl border border-navy-900/10 bg-white shadow-[0_4px_24px_-8px_rgba(10,23,48,0.1)]"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : globalIndex)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-serif text-[0.95rem] font-medium text-navy-900">
                    {faq.question}
                  </span>
                  <Plus
                    className={cn(
                      "h-4 w-4 shrink-0 text-gold-600 transition-transform duration-200",
                      isOpen && "rotate-45"
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "grid overflow-hidden px-5 text-sm leading-relaxed text-navy-900/60 transition-all duration-300",
                    isOpen ? "grid-rows-[1fr] pb-4 opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="min-h-0">{faq.answer}</div>
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
