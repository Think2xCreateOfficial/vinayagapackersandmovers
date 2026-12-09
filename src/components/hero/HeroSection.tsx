"use client";

import { useRef } from "react";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { AppImage } from "@/components/common/AppImage";
import { useHeroEntrance } from "@/animations/useHeroEntrance";
import { BUSINESS_INFO } from "@/data/business";
import { PRIMARY_CALL_URL } from "@/utils/contact";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useHeroEntrance({ scopeRef: sectionRef });

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative w-full bg-gradient-to-b from-[#E5F3FD] via-[#F5FAFF] to-white pt-6 sm:pt-8 lg:pt-9 pb-3 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1
            data-hero-animate="text"
            className="text-[1.875rem] sm:text-[2.5rem] lg:text-[3rem] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#17164B]"
          >
            Every Move Has a Story.
            <span className="block text-[#C20B68]">Let&apos;s Make Yours Easier.</span>
          </h1>

          <p
            data-hero-animate="text"
            className="mt-3 text-sm sm:text-base text-[#4D5570] max-w-xl mx-auto leading-relaxed font-medium"
          >
            Professional Packing &amp; Moving Services in {BUSINESS_INFO.city} for a Hassle-Free
            Relocation Experience.
          </p>

          <div
            data-hero-animate="text"
            className="mt-4 sm:mt-5 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#get-a-quote"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C20B68] px-6 py-2.5 sm:py-3 text-sm font-bold text-white shadow-sm hover:bg-[#A30856] transition-colors min-h-[44px]"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={PRIMARY_CALL_URL}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#246B79] px-6 py-2.5 sm:py-3 text-sm font-bold text-white shadow-sm hover:bg-[#1B535E] transition-colors min-h-[44px]"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call Now</span>
            </a>
          </div>

          <div
            data-hero-animate="text"
            className="mt-3 inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-[#17164B]"
          >
            <MapPin className="w-4 h-4 text-[#C20B68]" aria-hidden="true" />
            <span>{BUSINESS_INFO.city}</span>
          </div>
        </div>

        {/* Branded Moving Truck & Relocation Scene — anchored cleanly in first viewport */}
        <div className="mt-2 sm:mt-3 mx-auto max-w-[1060px] overflow-hidden">
          <div
            data-hero-animate="truck"
            className="relative w-full h-[215px] sm:h-[290px] md:h-[340px] lg:h-[385px] overflow-hidden rounded-2xl"
          >
            <AppImage
              src="/images/hero/vinayaga-moving-truck.webp"
              alt="Vinayaga Packers & Movers branded moving truck with household sofa, office workstations, and packed moving boxes"
              fill
              priority
              fetchPriority="high"
              quality={82}
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 92vw, 1060px"
              className="object-cover object-[center_74%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#EFF8FE] to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
