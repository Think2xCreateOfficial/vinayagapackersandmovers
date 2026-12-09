"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { AppImage } from "@/components/common/AppImage";
import { gsap, registerGsapPlugins, useGSAP } from "@/animations/gsap";
import { ANIMATION_CONFIG } from "@/components/animations/animationConfig";
import { ParallaxLayer } from "@/components/animations/ParallaxLayer";
import { BUSINESS_INFO } from "@/data/business";

export function AboutHero() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      const scope = sectionRef.current;
      if (!scope) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-about-hero]",
          { y: 16, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: ANIMATION_CONFIG.ease.out,
            clearProps: "transform,opacity",
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#30234F] text-white pt-14 sm:pt-20 pb-24 sm:pb-32"
    >
      {/* Large Photographic Hero Backdrop with Parallax & Vinayaga Brand Overlay */}
      <ParallaxLayer
        speedY={26}
        className="pointer-events-none absolute inset-0 opacity-35"
      >
        <AppImage
          src="/images/about/hero/vinayaga-about-hero.webp"
          alt="Commercial moving truck driving toward a modern city skyline representing Vinayaga Packers & Movers"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </ParallaxLayer>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#30234F]/95 via-[#30234F]/82 to-[#246B79]/60"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div
            data-about-hero
            className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-xs font-bold tracking-wide text-[#EAF3F7]"
          >
            <MapPin className="w-3.5 h-3.5 text-[#A92C68]" aria-hidden="true" />
            <span>
              {BUSINESS_INFO.name} &bull; {BUSINESS_INFO.city}
            </span>
          </div>

          <h1
            data-about-hero
            className="mt-5 text-[2rem] sm:text-[2.75rem] lg:text-[3.3rem] font-extrabold leading-[1.12] tracking-tight"
          >
            Moving People. Connecting Places.{" "}
            <span className="text-[#F3B6D2]">Making Every Move Easier.</span>
          </h1>

          <p
            data-about-hero
            className="mt-5 text-sm sm:text-base lg:text-lg text-[#EAF3F7]/90 leading-relaxed max-w-2xl"
          >
            Serving {BUSINESS_INFO.city} and beyond with dependable residential shifting,
            commercial relocation, packing, loading, unloading, and portable storage services led
            by local dedication and personal accountability.
          </p>

          <div data-about-hero className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              href="/#get-a-quote"
              className="inline-flex items-center gap-2 rounded-full bg-[#A92C68] px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#8E2256] transition-colors min-h-[44px]"
            >
              <span>Request a Moving Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white hover:bg-white/20 transition-colors min-h-[44px]"
            >
              <span>View Service Gallery</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Seamless Curved Lower Section Boundary */}
      <div aria-hidden="true" className="absolute inset-x-0 -bottom-px leading-none pointer-events-none">
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="block w-full h-10 sm:h-16 fill-white"
        >
          <path d="M0,32 C360,96 1080,0 1440,56 L1440,92 L0,92 Z" />
        </svg>
      </div>
    </section>
  );
}
