"use client";

import Link from "next/link";
import { ArrowRight, Compass, MessageSquare, PackageCheck } from "lucide-react";
import { AppImage } from "@/components/common/AppImage";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const IDENTITY_PILLARS = [
  {
    number: "01",
    title: "Local Understanding",
    description:
      "Based in Coimbatore, with a focus on understanding local relocation requirements.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Moving Assistance",
    description:
      "A range of moving-related services for residential and commercial requirements.",
    icon: PackageCheck,
  },
  {
    number: "03",
    title: "Direct Communication",
    description:
      "Customers can reach the business directly to discuss their moving requirements.",
    icon: MessageSquare,
  },
];

export function BusinessIdentity() {
  return (
    <section
      aria-labelledby="business-identity-heading"
      className="w-full py-14 sm:py-18 bg-white"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Side: Editorial Landscape Photograph */}
        <ScrollReveal className="lg:col-span-6">
          <div className="relative rounded-[24px] overflow-hidden border border-[#DCE7EF] bg-[#EAF3F7] shadow-[0_18px_48px_rgba(48,35,79,0.08)] aspect-[16/11]">
            <AppImage
              src="/images/about/identity/vinayaga-coimbatore-identity.webp"
              alt="Modern residential exterior representing household and business relocation services in Coimbatore"
              fill
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover object-center"
            />
          </div>
        </ScrollReveal>

        {/* Right Side: Editorial Typography + 3 Supporting Pillars + Discuss Your Move CTA */}
        <ScrollReveal className="lg:col-span-6" delay={0.08}>
          <span className="inline-block text-xs font-extrabold uppercase tracking-[0.16em] text-[#A92C68]">
            Local Moving Partner
          </span>

          <h2
            id="business-identity-heading"
            className="mt-2.5 text-[1.75rem] sm:text-[2.3rem] font-extrabold text-[#30234F] leading-[1.18] tracking-tight"
          >
            Rooted in Coimbatore. Ready for Your Next Move.
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#252A32] leading-relaxed">
            Every relocation begins with understanding the people, belongings and destinations
            involved. Vinayaga Packers &amp; Movers is a Coimbatore-based moving business focused
            on helping customers plan their household and business relocations.
          </p>

          <p className="mt-3 text-sm text-[#4D5570] leading-relaxed">
            From household shifting to commercial relocation, every move starts with
            understanding your requirements. Our focus is to make the enquiry and moving
            coordination process clear and straightforward.
          </p>

          {/* Three Compact Information Blocks */}
          <div className="mt-7 space-y-4 border-t border-[#EAF3F7] pt-6">
            {IDENTITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.number} className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#EAF3F7] text-[#246B79] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-extrabold text-[#30234F]">
                      <span className="text-[#A92C68] mr-1.5">{pillar.number} &mdash; </span>
                      {pillar.title}
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-sm text-[#4D5570] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-7">
            <Link
              href="/#get-a-quote"
              className="inline-flex items-center gap-2 rounded-full bg-[#A92C68] px-7 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#8E2256] transition-colors min-h-[44px]"
            >
              <span>Discuss Your Move</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
