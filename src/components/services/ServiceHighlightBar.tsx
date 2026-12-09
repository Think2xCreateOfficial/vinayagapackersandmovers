"use client";

import { useRef } from "react";
import {
  Building2,
  Home,
  MapPinned,
  Package,
  PackageCheck,
  PackageOpen,
  Warehouse,
} from "lucide-react";
import { useSectionReveal } from "@/animations/useSectionReveal";
import { SERVICES_DATA } from "@/data/services";
import type { ServiceId, ServiceItem } from "@/types";

interface ServiceHighlightBarProps {
  onSelectService: (service: ServiceItem) => void;
}

function ServiceGlyph({ id }: { id: ServiceId }) {
  const iconClass = "w-6 h-6 sm:w-7 sm:h-7 text-[#17164B] stroke-[1.75]";
  switch (id) {
    case "residential-moving":
      return <Home className={iconClass} aria-hidden="true" />;
    case "long-distance-moving":
      return <MapPinned className={iconClass} aria-hidden="true" />;
    case "commercial-moving":
      return <Building2 className={iconClass} aria-hidden="true" />;
    case "portable-storage":
      return <Warehouse className={iconClass} aria-hidden="true" />;
    case "loading-services":
      return <PackageCheck className={iconClass} aria-hidden="true" />;
    case "unloading-services":
      return <PackageOpen className={iconClass} aria-hidden="true" />;
    case "packing-services":
      return <Package className={iconClass} aria-hidden="true" />;
  }
}

export function ServiceHighlightBar({ onSelectService }: ServiceHighlightBarProps) {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal({ scopeRef: sectionRef, stagger: 0.045, yOffset: 14 });

  return (
    <section
      ref={sectionRef}
      aria-label="Service Quick Shortcuts"
      className="relative z-10 w-full -mt-5 sm:-mt-7 lg:-mt-9"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex md:grid md:grid-cols-4 lg:grid-cols-7 gap-3 overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory pb-2">
          {SERVICES_DATA.map((service) => (
            <button
              key={service.id}
              data-reveal
              type="button"
              onClick={() => onSelectService(service)}
              className="snap-start shrink-0 w-[118px] sm:w-[132px] md:w-auto flex flex-col items-center justify-center text-center bg-white rounded-[14px] border border-[#E4EDF4] px-2.5 py-3.5 sm:py-4 shadow-[0_8px_20px_rgba(23,22,75,0.06)] hover:border-[#C20B68] hover:-translate-y-0.5 transition-all min-h-[96px]"
            >
              <ServiceGlyph id={service.id} />
              <span className="mt-2 text-[11px] sm:text-xs font-bold text-[#17164B] leading-tight">
                {service.shortTitle}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
