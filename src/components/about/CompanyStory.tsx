"use client";

import { CheckCircle2 } from "lucide-react";
import { AppImage } from "@/components/common/AppImage";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { BUSINESS_INFO } from "@/data/business";

const STORY_HIGHLIGHTS = [
  "Residential household, apartment, and villa shifting",
  "Commercial office and workspace relocation",
  "Dedicated packing, loading, unloading, and portable storage",
];

export function CompanyStory() {
  return (
    <section aria-labelledby="company-story-heading" className="w-full py-12 sm:py-16 bg-white">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <ScrollReveal className="lg:col-span-6">
          <span className="inline-block text-xs font-extrabold uppercase tracking-[0.14em] text-[#246B79]">
            Who We Are
          </span>
          <h2
            id="company-story-heading"
            className="mt-2.5 text-[1.7rem] sm:text-[2.25rem] font-extrabold text-[#30234F] leading-tight tracking-tight"
          >
            A Moving Partner for Every New Beginning.
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#252A32] leading-relaxed">
            <strong>{BUSINESS_INFO.name}</strong>, owned by <strong>{BUSINESS_INFO.owner}</strong>{" "}
            and based in {BUSINESS_INFO.city}, {BUSINESS_INFO.state}, supports families and
            businesses through every stage of relocation. Whether shifting across neighbourhoods in
            Coimbatore or planning a long-distance move, our focus remains on clear planning and
            attentive handling.
          </p>

          <p className="mt-3.5 text-sm sm:text-base text-[#4D5570] leading-relaxed">
            From careful household packing and furniture wrapping to coordinated commercial office
            transitions, we work directly with each customer to align vehicle suitability, loading
            order, and delivery timing around their actual moving requirements.
          </p>

          <ul className="mt-6 space-y-2.5">
            {STORY_HIGHLIGHTS.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm font-semibold text-[#30234F]"
              >
                <CheckCircle2
                  className="w-5 h-5 text-[#A92C68] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal className="lg:col-span-6" delay={0.08}>
          <div className="relative rounded-[24px] overflow-hidden border border-[#DCE7EF] bg-[#EAF3F7] shadow-[0_16px_44px_rgba(48,35,79,0.08)] aspect-[16/11]">
            <AppImage
              src="/images/about/company/vinayaga-about-story.webp"
              alt="Prepared Indian living room with quilted furniture padding and sealed cardboard cartons ready for relocation"
              fill
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover object-center"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
