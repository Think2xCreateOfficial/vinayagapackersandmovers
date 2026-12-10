"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, ChevronUp, Star } from "lucide-react";

interface TestimonialCardProps {
  text: string;
  author: string;
  subtitle?: string;
  badge?: string;
  rating?: number;
  footerLabel?: string;
  isActiveMobile?: boolean;
  onExpandChange?: (expanded: boolean) => void;
}

export function TestimonialCard({
  text,
  author,
  subtitle,
  badge,
  rating,
  footerLabel,
  isActiveMobile = true,
  onExpandChange,
}: TestimonialCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [canExpand, setCanExpand] = useState(text.length > 155);
  const textRef = useRef<HTMLParagraphElement>(null);
  const contentId = useId();

  useEffect(() => {
    const el = textRef.current;
    if (!el || isExpanded) return;

    const checkOverflow = () => {
      // Measure collapsed overflow against 4-line clamp
      setCanExpand(el.scrollHeight > el.clientHeight + 2 || text.length > 175);
    };

    checkOverflow();
    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(checkOverflow);
      observer.observe(el);
      return () => observer.disconnect();
    }
  }, [text, isExpanded]);

  return (
    <article
      data-stagger-item
      className={`rounded-2xl bg-white border p-6 shadow-[0_6px_20px_rgba(48,35,79,0.04)] flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 ${
        isActiveMobile ? "border-[#246B79]/40 flex" : "border-[#E4EDF4] hidden md:flex"
      }`}
    >
      <div>
        {badge && (
          <span className="inline-block rounded-full bg-[#EAF3F7] px-3 py-1 text-[11px] font-bold text-[#246B79] mb-3">
            {badge}
          </span>
        )}

        <p
          id={contentId}
          ref={textRef}
          className={`text-sm text-[#334155] leading-relaxed whitespace-pre-line ${
            isExpanded ? "" : "line-clamp-4"
          }`}
        >
          {text}
        </p>

        {canExpand && (
          <button
            type="button"
            aria-expanded={isExpanded}
            aria-controls={contentId}
            onClick={() =>
              setIsExpanded((prev) => {
                const next = !prev;
                onExpandChange?.(next);
                return next;
              })
            }
            className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-[#A92C68] hover:text-[#8E2256] focus-visible:underline transition-colors"
          >
            <span>{isExpanded ? "Show Less" : "Read More"}</span>
            {isExpanded ? (
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      <div className="mt-5 pt-4 border-t border-[#F1F5F9]">
        {typeof rating === "number" && (
          <div
            className="flex items-center gap-0.5 mb-2"
            aria-label={`${rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }).map((_, starIdx) => (
              <Star
                key={starIdx}
                className={`w-4 h-4 ${
                  starIdx < rating ? "text-[#10B981] fill-[#10B981]" : "text-[#CBD5E1]"
                }`}
                aria-hidden="true"
              />
            ))}
          </div>
        )}
        <p className="text-sm font-bold text-[#30234F]">{author}</p>
        {subtitle && <p className="text-xs text-[#64748B] mt-0.5">{subtitle}</p>}
        {footerLabel && !subtitle && (
          <p className="text-xs font-semibold text-[#64748B] mt-0.5">{footerLabel}</p>
        )}
      </div>
    </article>
  );
}
