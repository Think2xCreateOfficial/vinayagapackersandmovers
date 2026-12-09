"use client";

import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Headset,
  Home,
  MapPinned,
  Package,
  PackageMinus,
  PackagePlus,
  Warehouse,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { StaggerReveal } from "@/components/animations/StaggerReveal";
import { SERVICES_DATA } from "@/data/services";
import type { ServiceId } from "@/types";

type CardIconId = ServiceId | "moving-support";

interface MovingServiceCardModel {
  id: CardIconId;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
}

function ServiceOutlineIcon({ id }: { id: CardIconId }) {
  const className = "w-6 h-6 text-white stroke-[1.9]";
  switch (id) {
    case "residential-moving":
      return <Home className={className} aria-hidden="true" />;
    case "long-distance-moving":
      return <MapPinned className={className} aria-hidden="true" />;
    case "commercial-moving":
      return <Building2 className={className} aria-hidden="true" />;
    case "portable-storage":
      return <Warehouse className={className} aria-hidden="true" />;
    case "loading-services":
      return <PackagePlus className={className} aria-hidden="true" />;
    case "unloading-services":
      return <PackageMinus className={className} aria-hidden="true" />;
    case "packing-services":
      return <Package className={className} aria-hidden="true" />;
    case "moving-support":
      return <Headset className={className} aria-hidden="true" />;
  }
}

const ABOUT_SERVICE_CARDS: MovingServiceCardModel[] = [
  ...SERVICES_DATA.map((service) => ({
    id: service.id,
    title: service.title,
    description: service.description,
    ctaLabel: `Enquire for ${service.shortTitle}`,
    href: `/?service=${encodeURIComponent(service.enquiryValue)}#get-a-quote`,
  })),
  {
    id: "moving-support",
    title: "Moving Support",
    description:
      "Get assistance understanding your relocation requirements and choosing the appropriate moving service.",
    ctaLabel: "Get Moving Guidance",
    href: "/#get-a-quote",
  },
];

export function MovingCapabilities() {
  return (
    <section
      aria-labelledby="our-moving-services-heading"
      className="w-full py-14 sm:py-16 bg-[#EFF6FA]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-2xl mx-auto">
          <span className="inline-block text-xs font-extrabold uppercase tracking-[0.14em] text-[#A92C68]">
            Our Moving Services
          </span>
          <h2
            id="our-moving-services-heading"
            className="mt-2.5 text-[1.7rem] sm:text-[2.25rem] font-extrabold text-[#30234F] tracking-tight"
          >
            Moving Solutions for Every Requirement
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4D5570]">
            Structured residential, commercial, long-distance, storage, packing, and handling
            assistance tailored to your move.
          </p>
        </ScrollReveal>

        <StaggerReveal className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ABOUT_SERVICE_CARDS.map((card, index) => {
            const hexBg = index % 2 === 0 ? "bg-[#A92C68]" : "bg-[#246B79]";
            return (
              <article
                key={card.id}
                data-stagger-item
                className="group rounded-2xl bg-white border border-[#DCE7EF] p-6 shadow-[0_8px_22px_rgba(48,35,79,0.05)] hover:border-[#A92C68] hover:-translate-y-0.5 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Hexagonal Icon Container */}
                  <div
                    className={`w-14 h-16 flex items-center justify-center ${hexBg} transition-transform duration-200 group-hover:scale-105`}
                    style={{
                      clipPath: "polygon(50% 0%, 96% 25%, 96% 75%, 50% 100%, 4% 75%, 4% 25%)",
                    }}
                  >
                    <ServiceOutlineIcon id={card.id} />
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold text-[#30234F]">{card.title}</h3>
                  <p className="mt-2 text-sm text-[#4D5570] leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#F1F5F9]">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#246B79] hover:text-[#A92C68] focus-visible:text-[#A92C68] transition-colors"
                  >
                    <span>{card.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </StaggerReveal>
      </div>
    </section>
  );
}
