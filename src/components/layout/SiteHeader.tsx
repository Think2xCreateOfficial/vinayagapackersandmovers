"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { PRIMARY_NAV_LINKS } from "@/data/navigation";
import { PRIMARY_CALL_URL } from "@/utils/contact";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
        mobileToggleRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const isActiveRoute = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href;
  };

  return (
    <header className="sticky top-0 z-30 w-full bg-white/98 border-b border-[#EAF3F7]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <BrandLogo compact />

        {/* Desktop Navigation — Home, About, Gallery */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
          {PRIMARY_NAV_LINKS.map((item) => {
            const active = isActiveRoute(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm font-semibold transition-colors py-1.5 relative ${
                  active
                    ? "text-[#A92C68] after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#A92C68] after:rounded-full"
                    : "text-[#30234F] hover:text-[#A92C68]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <a
            href={PRIMARY_CALL_URL}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE7EF] bg-white px-4 py-2 text-xs font-bold text-[#30234F] hover:border-[#246B79] hover:text-[#246B79] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#30234F]" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <Link
            href="/#get-a-quote"
            className="inline-flex items-center justify-center rounded-full bg-[#A92C68] px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#8E2256] transition-colors"
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          ref={mobileToggleRef}
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#30234F] hover:bg-[#EAF3F7] transition-colors"
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" aria-hidden="true" />
          ) : (
            <Menu className="w-6 h-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-[#EAF3F7] bg-white px-4 py-4 space-y-1 shadow-md"
        >
          {PRIMARY_NAV_LINKS.map((item) => {
            const active = isActiveRoute(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#EAF3F7] text-[#A92C68]"
                    : "text-[#30234F] hover:text-[#A92C68]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="pt-3 flex flex-col sm:flex-row gap-2.5 border-t border-[#EAF3F7]">
            <a
              href={PRIMARY_CALL_URL}
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#246B79] px-4 py-2.5 text-sm font-bold text-white"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call Now</span>
            </a>
            <Link
              href="/#get-a-quote"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 inline-flex items-center justify-center rounded-full bg-[#A92C68] px-4 py-2.5 text-sm font-bold text-white"
            >
              Get a Quote
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
