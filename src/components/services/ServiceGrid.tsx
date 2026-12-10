"use client";

import { useEffect, useRef, useState } from "react";
import { AppImage } from "@/components/common/AppImage";
import { useMobileSlideReveal, useSectionReveal } from "@/animations/useSectionReveal";
import { SERVICES_DATA } from "@/data/services";
import type { ServiceItem } from "@/types";

interface ServiceGridProps {
  onSelectService: (service: ServiceItem) => void;
}

const MOBILE_MAX_STEP = Math.max(0, SERVICES_DATA.length - 2);
const MOBILE_STEP_INTERVAL_MS = 3200;

export function ServiceGrid({ onSelectService }: ServiceGridProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [mobileIndex, setMobileIndex] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const [isMobilePaused, setIsMobilePaused] = useState(false);
  const [isInView, setIsInView] = useState(false);

  useSectionReveal({ scopeRef: sectionRef, stagger: 0.05, desktopOnly: true });
  useMobileSlideReveal({ scopeRef: sectionRef, variant: "diagonal-alternate" });

  // Track viewport visibility so auto-slide pauses cleanly when off-screen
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

  // Compute clamped horizontal pixel offset for smooth card-by-card mobile sliding
  useEffect(() => {
    if (typeof window === "undefined") return;

    const computeOffset = () => {
      if (
        typeof window.matchMedia !== "function" ||
        !window.matchMedia("(max-width: 767px)").matches
      ) {
        setTranslateX(0);
        return;
      }

      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;

      const cards = track.querySelectorAll<HTMLElement>("[data-service-card]");
      const target = cards[mobileIndex];
      if (!target) return;

      const maxScroll = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setTranslateX(Math.min(target.offsetLeft, maxScroll));
    };

    computeOffset();
    window.addEventListener("resize", computeOffset, { passive: true });
    return () => window.removeEventListener("resize", computeOffset);
  }, [mobileIndex]);

  // Rhythmic eased step-and-dwell auto-slide strictly on mobile (< 768px)
  useEffect(() => {
    if (typeof window === "undefined" || isMobilePaused || !isInView) return;
    if (typeof window.matchMedia !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(max-width: 767px)").matches) return;

    const interval = setInterval(() => {
      if (document.hidden) return;
      setMobileIndex((prev) => (prev >= MOBILE_MAX_STEP ? 0 : prev + 1));
    }, MOBILE_STEP_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [isMobilePaused, isInView]);

  const pauseTemporarily = (delayMs = 4500) => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    setIsMobilePaused(true);
    resumeTimerRef.current = setTimeout(() => {
      setIsMobilePaused(false);
    }, delayMs);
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
      if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        setMobileIndex((prev) =>
          dx < 0 ? (prev >= MOBILE_MAX_STEP ? 0 : prev + 1) : prev <= 0 ? MOBILE_MAX_STEP : prev - 1
        );
      }
    }
    pauseTemporarily(4500);
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="w-full pt-6 sm:pt-8 pb-6 overflow-hidden md:overflow-visible"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-extrabold text-[#17164B] mb-5 lg:sr-only">
          Our Services
        </h2>

        <div
          ref={viewportRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => pauseTemporarily(3000)}
          onFocusCapture={() => setIsMobilePaused(true)}
          onBlurCapture={() => pauseTemporarily(2500)}
          className="overflow-hidden md:overflow-visible pb-2"
        >
          <div
            ref={trackRef}
            style={{ transform: `translate3d(-${translateX}px, 0, 0)` }}
            className="flex md:grid md:grid-cols-4 lg:grid-cols-7 gap-3.5 transition-transform duration-[880ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform md:!transform-none md:!transition-none"
          >
            {SERVICES_DATA.map((service, index) => {
              const isHighlighted = index === mobileIndex;
              return (
                <button
                  key={service.id}
                  data-service-card
                  data-reveal
                  data-mobile-slide
                  type="button"
                  onClick={() => onSelectService(service)}
                  className={`group shrink-0 w-[156px] sm:w-[172px] md:w-auto flex flex-col overflow-hidden rounded-[14px] bg-white border shadow-[0_6px_18px_rgba(23,22,75,0.06)] hover:border-[#C20B68] hover:-translate-y-0.5 transition-all text-center ${
                    isHighlighted
                      ? "border-[#C20B68]/45 md:border-[#E4EDF4]"
                      : "border-[#E4EDF4]"
                  }`}
                >
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#EFF8FD]">
                    <AppImage
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 172px, 160px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex-1 flex items-center justify-center px-2.5 py-3">
                    <span className="text-xs sm:text-[13px] font-bold text-[#17164B] leading-snug group-hover:text-[#C20B68] transition-colors">
                      {service.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact mobile-only progress indicator & interactive step selector */}
        <div
          className="mt-3 flex md:hidden items-center justify-center gap-1.5"
          aria-label="Service showcase slide indicator"
        >
          {Array.from({ length: MOBILE_MAX_STEP + 1 }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`View services starting at card ${idx + 1}`}
              aria-current={mobileIndex === idx ? "true" : undefined}
              onClick={() => {
                setMobileIndex(idx);
                pauseTemporarily(5000);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                mobileIndex === idx ? "w-5 bg-[#C20B68]" : "w-1.5 bg-[#DCE7EF]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
