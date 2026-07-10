"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Star, UserRound } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";

function useVisibleCount() {
  const [count, setCount] = useState(1);
  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1024) setCount(3);
      else if (window.innerWidth >= 640) setCount(2);
      else setCount(1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return count;
}

export function Testimonials() {
  const visible = useVisibleCount();
  const maxIndex = Math.max(0, TESTIMONIALS.length - visible);
  const [index, setIndex] = useState(0);
  const [prevMaxIndex, setPrevMaxIndex] = useState(maxIndex);

  if (maxIndex !== prevMaxIndex) {
    setPrevMaxIndex(maxIndex);
    setIndex((i) => Math.min(i, maxIndex));
  }

  const next = useCallback(() => setIndex((i) => (i >= maxIndex ? 0 : i + 1)), [maxIndex]);
  const prev = useCallback(() => setIndex((i) => (i <= 0 ? maxIndex : i - 1)), [maxIndex]);

  useEffect(() => {
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [next]);

  return (
    <div className="relative">
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * (100 / visible)}%)` }}
        >
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="shrink-0 px-3" style={{ width: `${100 / visible}%` }}>
              <div className="flex h-full flex-col gap-4 rounded-2xl border border-navy-900/10 bg-white p-6 shadow-[0_4px_24px_-8px_rgba(10,23,48,0.12)]">
                <div className="flex gap-1 text-gold-500">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-[0.95rem] leading-relaxed text-navy-900/80">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-auto flex items-center gap-3 pt-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900/5 text-navy-900/50">
                    <UserRound className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-navy-900">{t.name}</p>
                    <p className="text-xs text-navy-900/50">{t.location}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {maxIndex > 0 && (
        <>
          <button
            aria-label="Previous testimonial"
            onClick={prev}
            className="absolute top-1/2 -left-4 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-navy-900/15 bg-white text-navy-900 shadow-md sm:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            aria-label="Next testimonial"
            onClick={next}
            className="absolute top-1/2 -right-4 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-navy-900/15 bg-white text-navy-900 shadow-md sm:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      <div className="mt-6 flex justify-center gap-2">
        {Array.from({ length: maxIndex + 1 }).map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-gold-500" : "w-2 bg-navy-900/15"}`}
          />
        ))}
      </div>
    </div>
  );
}
