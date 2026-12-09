"use client";

import { ParallaxLayer } from "@/components/animations/ParallaxLayer";

/**
 * Light-blue/pastel architectural cityscape illustration framing both sides of the centered
 * Contact enquiry form (inspired by Reference Image 3). Hidden from assistive technologies.
 */
export function CityscapeBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Centered soft sky-blue dome backdrop */}
      <div className="absolute left-1/2 -translate-x-1/2 top-4 w-[1120px] max-w-[140vw] h-[520px] rounded-t-full bg-gradient-to-b from-[#EAF4FD] via-[#F2F8FE] to-white" />

      {/* Subtle floating decorative clouds */}
      <ParallaxLayer
        speedY={14}
        className="hidden md:block absolute left-[8%] top-[14%] opacity-75"
      >
        <svg width="92" height="32" viewBox="0 0 92 32" fill="none">
          <path
            d="M8 26H84C84 19 78 14 71 14C69 8 63 4 56 4C48 4 42 9 40 16C38 14 35 13 31 13C24 13 18 18 18 25H8Z"
            stroke="#94B5DC"
            strokeWidth="1.5"
            fill="#FFFFFF"
          />
        </svg>
      </ParallaxLayer>

      <ParallaxLayer
        speedY={16}
        className="hidden md:block absolute right-[9%] top-[16%] opacity-75"
      >
        <svg width="84" height="28" viewBox="0 0 84 28" fill="none">
          <path
            d="M6 23H78C78 17 72 12 66 12C64 7 58 3 51 3C43 3 38 8 36 14C34 12 31 11 27 11C20 11 15 16 15 22H6Z"
            stroke="#94B5DC"
            strokeWidth="1.5"
            fill="#FFFFFF"
          />
        </svg>
      </ParallaxLayer>

      {/* Left Cityscape Architecture */}
      <ParallaxLayer
        speedY={22}
        className="hidden sm:block absolute left-0 bottom-0 w-[260px] md:w-[350px] lg:w-[460px] opacity-5"
      >
        <svg viewBox="0 0 420 290" fill="none" className="w-full h-auto">
          {/* Far pale skyline */}
          <rect x="190" y="95" width="76" height="195" fill="#F2F7FD" stroke="#BFD5EE" strokeWidth="1.5" />
          <rect x="276" y="130" width="68" height="160" fill="#F6FAFF" stroke="#BFD5EE" strokeWidth="1.5" />
          {/* Left tall residential/office tower */}
          <rect x="14" y="42" width="72" height="248" fill="#FFFFFF" stroke="#2D3E8B" strokeWidth="1.8" />
          <rect x="24" y="56" width="52" height="24" fill="#BBD4F8" stroke="#2D3E8B" strokeWidth="1.4" />
          <rect x="24" y="90" width="22" height="32" fill="#DCEAFF" stroke="#2D3E8B" strokeWidth="1.4" />
          <rect x="54" y="90" width="22" height="32" fill="#BBD4F8" stroke="#2D3E8B" strokeWidth="1.4" />
          <rect x="24" y="134" width="22" height="32" fill="#BBD4F8" stroke="#2D3E8B" strokeWidth="1.4" />
          <rect x="54" y="134" width="22" height="32" fill="#DCEAFF" stroke="#2D3E8B" strokeWidth="1.4" />
          <rect x="24" y="178" width="52" height="36" fill="#DCEAFF" stroke="#2D3E8B" strokeWidth="1.4" />
          {/* Slanted modern commercial building */}
          <path d="M98 92L218 168V290H98V92Z" fill="#FFFFFF" stroke="#2D3E8B" strokeWidth="1.8" />
          <path d="M110 116L204 176V242H110V116Z" fill="#CFE2FB" stroke="#2D3E8B" strokeWidth="1.4" />
          <line x1="142" y1="136" x2="142" y2="242" stroke="#2D3E8B" strokeWidth="1.4" />
          <line x1="174" y1="157" x2="174" y2="242" stroke="#2D3E8B" strokeWidth="1.4" />
          {/* Small trees */}
          <path d="M238 258L250 220L262 258H238Z" fill="#FFFFFF" stroke="#2D3E8B" strokeWidth="1.6" />
          <line x1="250" y1="258" x2="250" y2="290" stroke="#2D3E8B" strokeWidth="1.6" />
          <line x1="0" y1="289" x2="420" y2="289" stroke="#2D3E8B" strokeWidth="2" />
        </svg>
      </ParallaxLayer>

      {/* Right Cityscape Architecture */}
      <ParallaxLayer
        speedY={22}
        className="hidden sm:block absolute right-0 bottom-0 w-[260px] md:w-[350px] lg:w-[460px] opacity-5"
      >
        <svg viewBox="0 0 420 290" fill="none" className="w-full h-auto">
          {/* Far pale skyline */}
          <rect x="55" y="110" width="70" height="180" fill="#F2F7FD" stroke="#BFD5EE" strokeWidth="1.5" />
          {/* Residential house */}
          <path d="M138 186L172 146L206 186V290H138V186Z" fill="#FFFFFF" stroke="#2D3E8B" strokeWidth="1.8" />
          <rect x="154" y="198" width="14" height="18" fill="#BBD4F8" stroke="#2D3E8B" strokeWidth="1.4" />
          <rect x="176" y="198" width="14" height="18" fill="#BBD4F8" stroke="#2D3E8B" strokeWidth="1.4" />
          <rect x="164" y="244" width="16" height="46" fill="#DCEAFF" stroke="#2D3E8B" strokeWidth="1.4" />
          {/* Mid apartment building */}
          <rect x="218" y="116" width="84" height="174" fill="#FFFFFF" stroke="#2D3E8B" strokeWidth="1.8" />
          <rect x="230" y="132" width="24" height="28" fill="#BBD4F8" stroke="#2D3E8B" strokeWidth="1.4" />
          <rect x="266" y="132" width="24" height="28" fill="#DCEAFF" stroke="#2D3E8B" strokeWidth="1.4" />
          <rect x="230" y="172" width="24" height="28" fill="#DCEAFF" stroke="#2D3E8B" strokeWidth="1.4" />
          <rect x="266" y="172" width="24" height="28" fill="#BBD4F8" stroke="#2D3E8B" strokeWidth="1.4" />
          {/* Right commercial tower */}
          <rect x="314" y="52" width="90" height="238" fill="#FFFFFF" stroke="#2D3E8B" strokeWidth="1.8" />
          <rect x="328" y="68" width="62" height="32" fill="#BBD4F8" stroke="#2D3E8B" strokeWidth="1.4" />
          <rect x="328" y="112" width="26" height="44" fill="#DCEAFF" stroke="#2D3E8B" strokeWidth="1.4" />
          <rect x="364" y="112" width="26" height="44" fill="#BBD4F8" stroke="#2D3E8B" strokeWidth="1.4" />
          <rect x="328" y="168" width="62" height="44" fill="#BBD4F8" stroke="#2D3E8B" strokeWidth="1.4" />
          {/* Tree */}
          <path d="M104 260L116 224L128 260H104Z" fill="#FFFFFF" stroke="#2D3E8B" strokeWidth="1.6" />
          <line x1="116" y1="260" x2="116" y2="290" stroke="#2D3E8B" strokeWidth="1.6" />
          <line x1="0" y1="289" x2="420" y2="289" stroke="#2D3E8B" strokeWidth="2" />
        </svg>
      </ParallaxLayer>
    </div>
  );
}
