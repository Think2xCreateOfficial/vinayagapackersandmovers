"use client";

import { useRef } from "react";
import { ArrowRight, Building2, Home, Truck } from "lucide-react";
import { useSectionReveal } from "@/animations/useSectionReveal";
import { REQUIREMENT_CARDS } from "@/data/categories";
import type { CategoryId, RequirementCardItem } from "@/types";

interface RequirementCardsProps {
  onSelectRequirement: (card: RequirementCardItem) => void;
}

function RequirementIcon({ id }: { id: CategoryId }) {
  const iconClass = "w-6 h-6 text-[#1685A2]";
  switch (id) {
    case "home-relocation":
      return <Home className={iconClass} aria-hidden="true" />;
    case "business-relocation":
      return <Building2 className={iconClass} aria-hidden="true" />;
    case "long-distance":
      return <Truck className={iconClass} aria-hidden="true" />;
  }
}

export function RequirementCards({ onSelectRequirement }: RequirementCardsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal({ scopeRef: sectionRef, stagger: 0.08 });

  return (
    <section ref={sectionRef} aria-label="Relocation Pathways" className="w-full pt-4 pb-8">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {REQUIREMENT_CARDS.map((card, index) => (
            <button
              key={card.id}
              data-reveal
              type="button"
              onClick={() => onSelectRequirement(card)}
              className={`group flex items-center justify-between gap-3.5 text-left rounded-[16px] bg-white border border-[#E4EDF4] px-4 py-4 shadow-[0_6px_18px_rgba(23,22,75,0.05)] hover:border-[#1685A2] hover:-translate-y-0.5 transition-all ${
                index === 2 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-[#EFF8FD] flex items-center justify-center shrink-0">
                  <RequirementIcon id={card.id} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-extrabold text-[#17164B] group-hover:text-[#C20B68] transition-colors">
                    {card.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#4D5570] leading-snug">{card.description}</p>
                </div>
              </div>

              <span
                aria-hidden="true"
                className="w-8 h-8 rounded-full bg-[#1685A2] text-white flex items-center justify-center shrink-0 group-hover:bg-[#C20B68] group-hover:translate-x-0.5 transition-all"
              >
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
