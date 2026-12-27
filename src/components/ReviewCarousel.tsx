"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { ReviewItem } from "@/config/reviews";
import { cn } from "@/config/theme";

interface ReviewCarouselProps {
  items: ReviewItem[];
  autoPlayMs?: number;
}

export function ReviewCarousel({
  items,
  autoPlayMs = 5000,
}: ReviewCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = items.length;

  useEffect(() => {
    if (paused || count <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, autoPlayMs);
    return () => clearInterval(timer);
  }, [paused, count, autoPlayMs]);

  if (count === 0) return null;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % count);

  return (
    <div
      className="mt-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="overflow-hidden rounded-xl bg-[#F8F7F4]">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {items.map((review) => (
            <blockquote
              key={review.id}
              className="w-full shrink-0 p-4 sm:p-5"
              aria-label={`Review by ${review.author}`}
            >
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <Star key={idx} className="h-3.5 w-3.5 fill-amber-400" />
                ))}
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                &ldquo;{review.quote}&rdquo;
              </p>
              <footer className="mt-3 flex items-center justify-between text-xs">
                <span className="font-bold text-[#0E2F3D]">
                  {review.author}
                </span>
                {review.label && (
                  <span className="text-slate-500">{review.label}</span>
                )}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>

      {count > 1 && (
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {items.map((review, idx) => (
              <button
                key={review.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show review ${idx + 1}`}
                className={cn(
                  "h-2 rounded-full transition-all",
                  idx === activeIndex
                    ? "w-6 bg-[#2B95D6]"
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                )}
              />
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous review"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0E2F3D] transition hover:border-[#2B95D6] hover:text-[#2B95D6]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next review"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0E2F3D] transition hover:border-[#2B95D6] hover:text-[#2B95D6]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
