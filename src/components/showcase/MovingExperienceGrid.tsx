"use client";

import { useEffect, useRef } from "react";
import { AppImage } from "@/components/common/AppImage";
import { EXPERIENCE_PANELS } from "@/data/experiencePanels";
import type { ExperiencePanelItem } from "@/types";

interface MovingExperienceGridProps {
  onSelectPanel?: (panel: ExperiencePanelItem) => void;
}

export function MovingExperienceGrid({ onSelectPanel }: MovingExperienceGridProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const scope = sectionRef.current;
    if (!scope || typeof window === "undefined") return;

    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.disconnect();

          const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
          const texts = Array.from(scope.querySelectorAll<HTMLElement>("[data-panel-text]"));
          texts.forEach((el, idx) => {
            el.animate?.(
              [
                { opacity: 0.25, transform: "translate3d(0, 16px, 0)" },
                { opacity: 1, transform: "translate3d(0, 0, 0)" },
              ],
              { duration: 550, delay: idx * 80, easing: ease, fill: "backwards" }
            );
          });

          const fleetImg = scope.querySelector<HTMLElement>("[data-panel-fleet-img]");
          fleetImg?.animate?.(
            [
              { opacity: 0.35, clipPath: "inset(0 10% 0 0)", transform: "translate3d(-18px, 0, 0)" },
              { opacity: 1, clipPath: "inset(0 0% 0 0)", transform: "translate3d(0, 0, 0)" },
            ],
            { duration: 850, easing: ease, fill: "backwards" }
          );

          const packingImg = scope.querySelector<HTMLElement>("[data-panel-packing-img]");
          packingImg?.animate?.(
            [
              { opacity: 0.35, transform: "translate3d(0, 20px, 0)" },
              { opacity: 1, transform: "translate3d(0, 0, 0)" },
            ],
            { duration: 750, delay: 100, easing: ease, fill: "backwards" }
          );
          break;
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 }
    );

    observer.observe(scope);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Modern Moving Fleet and Quality Packing Materials"
      className="w-full py-8 sm:py-10 bg-white"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {EXPERIENCE_PANELS.map((panel) => {
          const isFleet = panel.id === "fleet";
          return (
            <article
              key={panel.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[20px] bg-[#FAFBFD] border border-[#E4EDF4] shadow-[0_6px_22px_rgba(23,22,75,0.04)] min-h-[340px] sm:min-h-[380px]"
            >
              {/* Upper-left Editorial Content */}
              <div className="relative z-10 p-6 sm:p-8 max-w-md">
                <h3
                  data-panel-text
                  className="text-xl sm:text-2xl font-extrabold text-[#17164B] tracking-tight"
                >
                  {panel.title}
                </h3>
                <p
                  data-panel-text
                  className="mt-2.5 text-sm text-[#4D5570] leading-relaxed"
                >
                  {panel.description}
                </p>
                {onSelectPanel && (
                  <button
                    type="button"
                    onClick={() => onSelectPanel(panel)}
                    className="mt-4 inline-flex items-center text-xs font-bold text-[#C20B68] hover:text-[#A30856] transition-colors"
                  >
                    Enquire about {panel.title} &rarr;
                  </button>
                )}
              </div>

              {/* Dominant Visual positioned in lower/right area blending naturally */}
              <div
                {...(isFleet ? { "data-panel-fleet-img": "" } : { "data-panel-packing-img": "" })}
                className="relative w-full h-[195px] sm:h-[225px] mt-auto overflow-hidden"
              >
                <AppImage
                  src={panel.image}
                  alt={panel.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className={`object-cover transition-transform duration-500 group-hover:scale-[1.02] ${
                    isFleet ? "object-[center_64%]" : "object-center"
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#FAFBFD] to-transparent"
                />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
