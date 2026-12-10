"use client";

import { useEffect, useRef, useState } from "react";
import {
  Building2,
  Home,
  MapPinned,
  Package,
  PackageCheck,
  PackageOpen,
  Warehouse,
} from "lucide-react";
import { useMobileSlideReveal, useSectionReveal } from "@/animations/useSectionReveal";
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
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isInView, setIsInView] = useState(true);
  const [isTouchPaused, setIsTouchPaused] = useState(false);

  useSectionReveal({ scopeRef: sectionRef, stagger: 0.045, yOffset: 14, desktopOnly: true });
  useMobileSlideReveal({ scopeRef: sectionRef, variant: "ribbon-left" });

  useEffect(() => {
    const scope = sectionRef.current;
    if (!scope || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.01 }
    );
    observer.observe(scope);

    return () => {
      observer.disconnect();
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const handleTouchPause = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    setIsTouchPaused(true);
  };

  const handleTouchResume = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      setIsTouchPaused(false);
    }, 2200);
  };

  const renderCard = (service: ServiceItem, isClone: boolean) => (
    <button
      key={isClone ? `${service.id}-clone` : service.id}
      data-reveal={isClone ? undefined : true}
      data-mobile-slide={isClone ? undefined : true}
      type="button"
      tabIndex={isClone ? -1 : undefined}
      onClick={() => onSelectService(service)}
      className="shrink-0 w-[118px] sm:w-[132px] md:w-auto flex flex-col items-center justify-center text-center bg-white rounded-[14px] border border-[#E4EDF4] px-2.5 py-3.5 sm:py-4 shadow-[0_8px_20px_rgba(23,22,75,0.06)] hover:border-[#C20B68] hover:-translate-y-0.5 transition-all min-h-[96px]"
    >
      <ServiceGlyph id={service.id} />
      <span className="mt-2 text-[11px] sm:text-xs font-bold text-[#17164B] leading-tight">
        {service.shortTitle}
      </span>
    </button>
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Service Quick Shortcuts"
      className="relative z-10 w-full -mt-5 sm:-mt-7 lg:-mt-9 overflow-hidden md:overflow-visible"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div
          className="overflow-hidden md:overflow-visible pb-2 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] md:[mask-image:none]"
          onTouchStart={handleTouchPause}
          onTouchEnd={handleTouchResume}
          onTouchCancel={handleTouchResume}
        >
          <div
            data-paused={!isInView || isTouchPaused ? "true" : "false"}
            className="vinayaga-mobile-marquee md:grid md:grid-cols-4 lg:grid-cols-7 md:gap-3 md:w-full"
          >
            <div className="flex shrink-0 gap-3 pr-3 md:contents">
              {SERVICES_DATA.map((service) => renderCard(service, false))}
            </div>
            <div aria-hidden="true" className="flex shrink-0 gap-3 pr-3 md:hidden">
              {SERVICES_DATA.map((service) => renderCard(service, true))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
