"use client";

import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { StaggerReveal } from "@/components/animations/StaggerReveal";
import { APPROACH_PRINCIPLES } from "@/data/about";

export function OurApproach() {
  return (
    <section
      aria-labelledby="our-approach-heading"
      className="relative w-full bg-[#30234F] text-white py-20 sm:py-24 overflow-hidden"
    >
      {/* Seamless Curved Top Boundary matching #EFF6FA */}
      <div aria-hidden="true" className="absolute inset-x-0 -top-px leading-none pointer-events-none">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block w-full h-8 sm:h-12 fill-[#EFF6FA]"
        >
          <path d="M0,-2 L1440,-2 L1440,36 C1040,76 400,0 0,52 Z" />
        </svg>
      </div>

      {/* Subtle Brand Teal Geometric Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 w-96 h-96 rounded-full bg-[#246B79]/25 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl">
          <span className="inline-block text-xs font-extrabold uppercase tracking-[0.14em] text-[#F3B6D2]">
            Our Approach
          </span>
          <h2
            id="our-approach-heading"
            className="mt-2.5 text-[1.75rem] sm:text-[2.35rem] font-extrabold leading-tight tracking-tight"
          >
            Every Move Deserves Care and Attention.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#EAF3F7]/85 leading-relaxed">
            Four practical principles guide how we plan, prepare, communicate, and coordinate each
            moving enquiry.
          </p>
        </ScrollReveal>

        <StaggerReveal className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {APPROACH_PRINCIPLES.map((principle) => (
            <article
              key={principle.number}
              data-stagger-item
              className="rounded-2xl bg-white/8 border border-white/15 p-6 backdrop-blur-xs hover:border-[#A92C68] transition-colors"
            >
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#246B79] text-white text-sm font-extrabold">
                {principle.number}
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-white">{principle.title}</h3>
              <p className="mt-2.5 text-sm text-[#EAF3F7]/85 leading-relaxed">
                {principle.description}
              </p>
            </article>
          ))}
        </StaggerReveal>
      </div>

      {/* Seamless Curved Bottom Boundary matching white section below */}
      <div aria-hidden="true" className="absolute inset-x-0 -bottom-px leading-none pointer-events-none">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block w-full h-8 sm:h-12 fill-white"
        >
          <path d="M0,48 C420,4 1020,76 1440,22 L1440,74 L0,74 Z" />
        </svg>
      </div>
    </section>
  );
}
