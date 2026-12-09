"use client";

import { useRef } from "react";
import { useSectionReveal } from "@/animations/useSectionReveal";

export function EditorialStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal({ scopeRef: sectionRef, stagger: 0.08 });

  return (
    <section id="about" ref={sectionRef} className="w-full pt-10 sm:pt-12 lg:pt-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 text-center">
        <h2
          data-reveal
          className="text-[1.4rem] sm:text-[1.85rem] lg:text-[2.15rem] font-extrabold leading-[1.2] text-[#30234F] max-w-2xl mx-auto"
        >
          Moving Made Simpler.
          <span className="block">From the First Box to the Final Destination.</span>
        </h2>
      </div>
    </section>
  );
}
