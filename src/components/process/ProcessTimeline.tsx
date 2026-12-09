"use client";

import { Fragment, useRef } from "react";
import { ChevronRight } from "lucide-react";
import { useSectionReveal } from "@/animations/useSectionReveal";
import { PROCESS_STEPS } from "@/data/process";

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal({ scopeRef: sectionRef, stagger: 0.08 });

  return (
    <section id="how-it-works" ref={sectionRef} className="w-full py-10 sm:py-12">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div data-reveal className="text-center max-w-2xl mx-auto">
          <h2 className="text-[1.6rem] sm:text-[2rem] font-extrabold text-[#17164B]">
            How Your Move Works
          </h2>
          <p className="mt-2 text-sm sm:text-[15px] text-[#4D5570]">
            A simple and stress-free process in 5 easy steps.
          </p>
        </div>

        {/* Desktop / Tablet horizontal timeline */}
        <ol className="mt-8 hidden md:flex items-start justify-between gap-2 max-w-7xl mx-auto">
          {PROCESS_STEPS.map((step, index) => (
            <Fragment key={step.stepNumber}>
              <li
                data-reveal
                className="flex-1 flex flex-col items-center text-center px-2"
              >
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#246B79] to-[#246B79] text-white font-extrabold text-base flex items-center justify-center shadow-sm">
                  {step.stepNumber}
                </div>
                <h3 className="mt-3 text-sm font-bold text-[#17164B] leading-snug">
                  {step.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#4D5570] leading-relaxed">
                  {step.description}
                </p>
              </li>
              {index < PROCESS_STEPS.length - 1 && (
                <li aria-hidden="true" className="pt-3 text-[#C20B68] shrink-0">
                  <ChevronRight className="w-5 h-5" />
                </li>
              )}
            </Fragment>
          ))}
        </ol>

        {/* Mobile vertical timeline */}
        <ol className="mt-7 md:hidden space-y-4 max-w-md mx-auto">
          {PROCESS_STEPS.map((step, index) => (
            <li key={step.stepNumber} data-reveal className="relative flex items-start gap-4">
              {index < PROCESS_STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-5 top-10 bottom-[-16px] w-0.5 bg-[#DCE7EF]"
                />
              )}
              <div className="relative z-10 w-10 h-10 rounded-full bg-gradient-to-br from-[#246B79] to-[#30234F] text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-sm">
                {step.stepNumber}
              </div>
              <div className="pt-1">
                <h3 className="text-sm font-bold text-[#17164B]">{step.title}</h3>
                <p className="mt-0.5 text-xs text-[#4D5570] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
