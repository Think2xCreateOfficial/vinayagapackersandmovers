"use client";

import { useRef } from "react";
import { AppImage } from "@/components/common/AppImage";
import { useSectionReveal } from "@/animations/useSectionReveal";
import { SERVICES_DATA } from "@/data/services";
import type { ServiceItem } from "@/types";

interface ServiceGridProps {
  onSelectService: (service: ServiceItem) => void;
}

export function ServiceGrid({ onSelectService }: ServiceGridProps) {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal({ scopeRef: sectionRef, stagger: 0.05 });

  return (
    <section id="services" ref={sectionRef} className="w-full pt-6 sm:pt-8 pb-6">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-extrabold text-[#17164B] mb-5 lg:sr-only">
          Our Services
        </h2>

        <div className="flex md:grid md:grid-cols-4 lg:grid-cols-7 gap-3.5 overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory pb-2">
          {SERVICES_DATA.map((service) => (
            <button
              key={service.id}
              data-reveal
              type="button"
              onClick={() => onSelectService(service)}
              className="group snap-start shrink-0 w-[148px] sm:w-[164px] md:w-auto flex flex-col overflow-hidden rounded-[14px] bg-white border border-[#E4EDF4] shadow-[0_6px_18px_rgba(23,22,75,0.06)] hover:border-[#C20B68] hover:-translate-y-0.5 transition-all text-center"
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#EFF8FD]">
                <AppImage
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 164px, 160px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex-1 flex items-center justify-center px-2.5 py-3">
                <span className="text-xs sm:text-[13px] font-bold text-[#17164B] leading-snug group-hover:text-[#C20B68] transition-colors">
                  {service.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
