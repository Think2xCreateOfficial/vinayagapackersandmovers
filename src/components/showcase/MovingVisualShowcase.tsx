"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { AppImage } from "@/components/common/AppImage";
import { useSectionReveal } from "@/animations/useSectionReveal";
import { CATEGORY_OPTIONS } from "@/data/categories";
import type { CategoryId, CategoryOption } from "@/types";

interface MovingVisualShowcaseProps {
  activeCategory: CategoryId;
  onEnquireCategory: (category: CategoryOption) => void;
}

export function MovingVisualShowcase({
  activeCategory,
  onEnquireCategory,
}: MovingVisualShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal({ scopeRef: sectionRef, stagger: 0.08 });

  const currentCategory =
    CATEGORY_OPTIONS.find((item) => item.id === activeCategory) ?? CATEGORY_OPTIONS[0];

  return (
    <section
      ref={sectionRef}
      aria-label="Relocation Showcase"
      className="w-full pt-5 sm:pt-7 pb-4 bg-gradient-to-b from-white via-[#F4FAFF] to-white"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="relative mx-auto max-w-[1160px] rounded-2xl overflow-hidden bg-white"
        >
          <div className="relative aspect-[16/8] sm:aspect-[21/9] w-full overflow-hidden">
            <AppImage
              src="/images/showcase/moving-showcase.webp"
              alt="Layered editorial showcase showing a residential home, stacked moving boxes with sofa, and modern commercial office building"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 92vw, 1160px"
              className="object-cover object-[center_72%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent"
            />
          </div>

          <div className="mt-2 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 px-4 pb-2 text-center">
            <p className="text-xs sm:text-sm font-medium text-[#4D5570]">
              {currentCategory.showcaseCaption}
            </p>
            <button
              type="button"
              onClick={() => onEnquireCategory(currentCategory)}
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#C20B68] hover:text-[#A30856] transition-colors shrink-0"
            >
              <span>Enquire for {currentCategory.label}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
