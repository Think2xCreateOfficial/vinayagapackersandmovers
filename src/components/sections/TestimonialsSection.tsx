"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { StaggerReveal } from "@/components/animations/StaggerReveal";
import { TestimonialCard } from "@/components/sections/TestimonialCard";
import { TESTIMONIAL_EMPTY_SLOTS, VERIFIED_TESTIMONIALS } from "@/data/testimonials";

export function TestimonialsSection() {
  const hasVerifiedReviews = VERIFIED_TESTIMONIALS.length > 0;
  const itemsCount = hasVerifiedReviews
    ? VERIFIED_TESTIMONIALS.length
    : TESTIMONIAL_EMPTY_SLOTS.length;

  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? itemsCount - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === itemsCount - 1 ? 0 : prev + 1));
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

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="w-full py-12 sm:py-16 bg-[#F8FAFC] border-t border-[#EDF2F7]"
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
            </div>

            <div className="mt-6 flex items-center gap-3">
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
          </div>

          {/* Right Carousel Stage (No customer photos, no avatars, expandable Read More / Show Less) */}
          <div className="lg:col-span-9">
            <StaggerReveal className="grid grid-cols-1 md:grid-cols-3 gap-5 h-full items-start">
              {hasVerifiedReviews
                ? VERIFIED_TESTIMONIALS.map((review, idx) => (
                    <TestimonialCard
                      key={review.id}
                      text={`\u201C${review.quote}\u201D`}
                      author={review.customerName}
                      subtitle={[review.serviceCategory, review.source]
                        .filter(Boolean)
                        .join(" \u2022 ")}
                      rating={review.rating}
                      isActiveMobile={idx === activeIndex}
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
