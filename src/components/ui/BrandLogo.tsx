import Link from "next/link";
import { AppImage } from "@/components/common/AppImage";
import { BUSINESS_INFO } from "@/data/business";

interface BrandLogoProps {
  compact?: boolean;
  showTagline?: boolean;
}

export function BrandLogo({ compact = false, showTagline = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 group focus-visible:rounded-lg"
    >
      <AppImage
        src="/images/brand/vinayaga-logo.svg"
        alt=""
        width={compact ? 54 : 64}
        height={compact ? 26 : 31}
        compactFallback
        className="shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
        priority
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-extrabold tracking-tight text-[#30234F] uppercase ${
            compact ? "text-sm sm:text-base" : "text-base sm:text-lg"
          }`}
        >
          {BUSINESS_INFO.shortName}
        </span>
        <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.06em] text-[#30234F] uppercase mt-0.5">
          PACKERS &amp; MOVERS
        </span>
        {showTagline && (
          <span className="text-[10px] italic text-[#4D5570] mt-1 font-medium">
            {BUSINESS_INFO.tagline}
          </span>
        )}
        <span className="sr-only">Home</span>
      </span>
    </Link>
  );
}
