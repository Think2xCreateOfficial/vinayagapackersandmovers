"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, Quote } from "lucide-react";
import {
  triggerMobileHorizontalSlide,
  useMobileSlideReveal,
} from "@/animations/useSectionReveal";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { StaggerReveal } from "@/components/animations/StaggerReveal";
import { TestimonialCard } from "@/components/sections/TestimonialCard";
import {
  JUSTDIAL_PROFILE_URL,
  TESTIMONIAL_EMPTY_SLOTS,
  VERIFIED_TESTIMONIALS,
} from "@/data/testimonials";

export function TestimonialsSection() {
  const hasVerifiedReviews = VERIFIED_TESTIMONIALS.length > 0;
  const itemsCount = hasVerifiedReviews
    ? VERIFIED_TESTIMONIALS.length
    : TESTIMONIAL_EMPTY_SLOTS.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [isMobilePaused, setIsMobilePaused] = useState(false);
  const [expandedCardCount, setExpandedCardCount] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const slideDirectionRef = useRef<"next" | "prev" | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useMobileSlideReveal({
    scopeRef: sectionRef,
    variant: "editorial-depth",
    selector: "[data-testimonial-mobile-slide]",
  });

  useEffect(() => {
    const scope = sectionRef.current;
    if (!scope || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.1 }
    );
    observer.observe(scope);

    return () => {
      observer.disconnect();
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const dir = slideDirectionRef.current;
    if (!dir) return;
    slideDirectionRef.current = null;
    const anim = triggerMobileHorizontalSlide(stageRef.current, dir);
    return () => anim?.cancel();
  }, [activeIndex]);

  // Slow editorial auto-slide strictly on mobile (< 768px), paused on interaction or Read More expand
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !isInView ||
      isMobilePaused ||
      expandedCardCount > 0 ||
      itemsCount <= 1
    ) {
      return;
    }
    if (typeof window.matchMedia !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(max-width: 767px)").matches) return;

    const interval = setInterval(() => {
      if (document.hidden) return;
      slideDirectionRef.current = "next";
      setActiveIndex((prev) => (prev === itemsCount - 1 ? 0 : prev + 1));
    }, 4600);

    return () => clearInterval(interval);
  }, [isInView, isMobilePaused, expandedCardCount, itemsCount]);

  const pauseTemporarily = (delayMs = 5500) => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    setIsMobilePaused(true);
    resumeTimerRef.current = setTimeout(() => {
      setIsMobilePaused(false);
    }, delayMs);
  };

  const handlePrev = () => {
    slideDirectionRef.current = "prev";
    setExpandedCardCount(0);
    setActiveIndex((prev) => (prev === 0 ? itemsCount - 1 : prev - 1));
    pauseTemporarily(6000);
  };

  const handleNext = () => {
    slideDirectionRef.current = "next";
    setExpandedCardCount(0);
    setActiveIndex((prev) => (prev === itemsCount - 1 ? 0 : prev + 1));
    pauseTemporarily(6000);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) return;
    setIsMobilePaused(true);
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    touchStartRef.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (start && event.changedTouches.length === 1) {
      const dx = event.changedTouches[0].clientX - start.x;
      const dy = event.changedTouches[0].clientY - start.y;
      if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0) {
          handleNext();
        } else {
          handlePrev();
        }
        return;
      }
    }
    pauseTemporarily(5000);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    }
  };

  const progressWidth = `${((activeIndex + 1) / itemsCount) * 100}%`;

  const visibleVerifiedReviews = hasVerifiedReviews
    ? Array.from({ length: Math.min(3, VERIFIED_TESTIMONIALS.length) }).map((_, offset) => {
        const idx = (activeIndex + offset) % VERIFIED_TESTIMONIALS.length;
        return { review: VERIFIED_TESTIMONIALS[idx], isPrimaryMobile: offset === 0 };
      })
    : [];

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      aria-labelledby="testimonials-heading"
      className="w-full py-12 sm:py-16 bg-[#F8FAFC] border-t border-[#EDF2F7] overflow-hidden md:overflow-visible"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-2xl mx-auto">
          <h2
            id="testimonials-heading"
            className="text-[1.7rem] sm:text-[2.2rem] font-extrabold text-[#30234F] tracking-tight leading-tight"
          >
            Moving Stories. Happy Customers.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4D5570] leading-relaxed">
            Every successful move is built on trust, care and a commitment to making relocation
            easier.
          </p>
        </ScrollReveal>

        <div
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
          onKeyDown={handleKeyDown}
        >
          {/* Left Editorial Intro & Carousel Controls */}
          <div className="lg:col-span-3 flex flex-col justify-between">
            <div>
              <Quote className="w-10 h-10 text-[#CBD5E1] fill-[#CBD5E1]" aria-hidden="true" />
              <p className="mt-4 text-xl sm:text-2xl font-bold text-[#30234F] leading-snug">
                What our customers are saying
              </p>
              {hasVerifiedReviews && (
                <a
                  href={JUSTDIAL_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#246B79] hover:text-[#A92C68] transition-colors"
                >
                  <span>Reviews</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="mt-6 space-y-2.5">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous customer story"
                  className="w-10 h-10 rounded-full border border-[#DCE7EF] bg-white text-[#30234F] flex items-center justify-center hover:border-[#A92C68] hover:text-[#A92C68] transition-colors shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>

                <div
                  aria-hidden="true"
                  className="flex-1 h-1 bg-[#E2E8F0] rounded-full overflow-hidden"
                >
                  <div
                    className="h-full bg-[#30234F] rounded-full transition-all duration-300"
                    style={{ width: progressWidth }}
                  />
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next customer story"
                  className="w-10 h-10 rounded-full border border-[#DCE7EF] bg-white text-[#30234F] flex items-center justify-center hover:border-[#A92C68] hover:text-[#A92C68] transition-colors shrink-0"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <p className="text-xs font-semibold text-[#64748B] text-right tabular-nums">
                {activeIndex + 1} / {itemsCount}
              </p>
            </div>
          </div>

          {/* Right Carousel Stage (No customer photos, no avatars, expandable Read More / Show Less) */}
          <div
            ref={stageRef}
            data-testimonial-mobile-slide
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="lg:col-span-9 overflow-hidden md:overflow-visible"
          >
            <StaggerReveal
              desktopOnly
              className="grid grid-cols-1 md:grid-cols-3 gap-5 h-full items-start"
            >
              {hasVerifiedReviews
                ? visibleVerifiedReviews.map(({ review, isPrimaryMobile }) => (
                    <TestimonialCard
                      key={review.id}
                      text={`\u201C${review.quote}\u201D`}
                      author={review.customerName}
                      subtitle={[review.serviceCategory, review.source]
                        .filter(Boolean)
                        .join(" \u2022 ")}
                      rating={review.rating}
                      isActiveMobile={isPrimaryMobile}
                      onExpandChange={(expanded) =>
                        setExpandedCardCount((c) => Math.max(0, c + (expanded ? 1 : -1)))
                      }
                    />
                  ))
                : TESTIMONIAL_EMPTY_SLOTS.map((slot, idx) => (
                    <TestimonialCard
                      key={slot.id}
                      badge={slot.category}
                      text={slot.body}
                      author={slot.title}
                      footerLabel="Verified reviews awaiting publication"
                      isActiveMobile={idx === activeIndex}
                    />
                  ))}
            </StaggerReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
