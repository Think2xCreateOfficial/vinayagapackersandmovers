"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useSectionReveal } from "@/animations/useSectionReveal";

export function ContactCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal({ scopeRef: sectionRef, stagger: 0.08 });

  return (
    <section
      ref={sectionRef}
      aria-label="Direct Contact Call to Action"
      className="w-full py-6 sm:py-8 bg-white"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="relative overflow-hidden rounded-[18px] bg-[#30234F] px-6 sm:px-8 py-6 sm:py-7 text-white shadow-md"
        >
          {/* Teal diagonal accent matching Vinayaga brand */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-y-0 left-[44%] w-28 bg-[#246B79]/90 -skew-x-[24deg] pointer-events-none"
          />

          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold leading-tight">
                Ready to Move? Let&apos;s Get Started!
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-white/85">
                Contact us today for a smooth and stress-free relocation.
              </p>
            </div>

            <Link
              href="/#get-a-quote"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#A92C68] px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#8E2256] transition-colors min-h-[44px] shrink-0"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
