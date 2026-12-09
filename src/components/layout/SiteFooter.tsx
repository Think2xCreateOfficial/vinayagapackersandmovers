"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { BUSINESS_INFO } from "@/data/business";
import { FOOTER_QUICK_LINKS } from "@/data/navigation";
import {
  ALTERNATE_CALL_URL,
  PRIMARY_CALL_URL,
  PRIMARY_EMAIL_URL,
} from "@/utils/contact";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer-contact" className="w-full pt-10 bg-white border-t border-[#EAF3F7]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pb-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Col 1: Brand & Business Introduction */}
        <div className="md:col-span-4 space-y-3">
          <BrandLogo showTagline />
          <p className="text-xs sm:text-[13px] text-[#4D5570] leading-relaxed max-w-xs">
            Coimbatore-based packing and moving services for residential, commercial, and
            long-distance relocation requirements.
          </p>
        </div>

        {/* Col 2: Quick Links */}
        <div className="md:col-span-3">
          <h2 className="text-sm font-extrabold text-[#30234F]">Quick Links</h2>
          <ul className="mt-2 space-y-1 text-xs sm:text-[13px] text-[#4D5570]">
            {FOOTER_QUICK_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="inline-flex items-center min-h-[28px] py-0.5 hover:text-[#A92C68] transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Contact Information */}
        <div className="md:col-span-5">
          <h2 className="text-sm font-extrabold text-[#30234F]">Contact Information</h2>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-[13px] text-[#4D5570]">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#A92C68] shrink-0 mt-0.5" aria-hidden="true" />
              <address className="not-italic leading-relaxed">
                {BUSINESS_INFO.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>

            <div className="space-y-2">
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#A92C68] shrink-0 mt-1.5" aria-hidden="true" />
                <div className="flex flex-col space-y-1 font-semibold text-[#30234F]">
                  <a
                    href={PRIMARY_CALL_URL}
                    className="inline-flex items-center min-h-[28px] py-0.5 hover:text-[#A92C68] transition-colors"
                  >
                    {BUSINESS_INFO.phone}
                  </a>
                  <a
                    href={ALTERNATE_CALL_URL}
                    className="inline-flex items-center min-h-[28px] py-0.5 hover:text-[#A92C68] transition-colors"
                  >
                    {BUSINESS_INFO.alternatePhone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#A92C68] shrink-0" aria-hidden="true" />
                <a
                  href={PRIMARY_EMAIL_URL}
                  className="inline-flex items-center min-h-[28px] py-0.5 font-medium text-[#30234F] hover:text-[#A92C68] transition-colors break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="w-full bg-[#30234F] text-white/90 text-[11px] sm:text-xs py-3.5 px-4 text-center">
        <p>
          &copy; {currentYear} {BUSINESS_INFO.name}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
