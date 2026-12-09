import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { AppImage } from "@/components/common/AppImage";
import { BUSINESS_INFO } from "@/data/business";
import { PRIMARY_CALL_URL } from "@/utils/contact";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-16 bg-gradient-to-b from-[#EFF8FD] via-[#F7FBFF] to-white">
      <div className="max-w-lg w-full rounded-2xl bg-white border border-[#DCE7EF] p-6 sm:p-10 text-center shadow-[0_14px_40px_rgba(23,22,75,0.08)]">
        <div className="mx-auto w-24 mb-5">
          <AppImage
            src="/images/brand/vinayaga-logo.svg"
            alt={`${BUSINESS_INFO.name} moving truck`}
            width={96}
            height={46}
            compactFallback
            priority
            className="w-full h-auto"
          />
        </div>

        <p className="text-xs font-extrabold uppercase tracking-widest text-[#C20B68]">Error 404</p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#17164B] tracking-tight">
          Looks Like This Page Has Moved!
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#4D5570] leading-relaxed">
          The page you&apos;re looking for could not be found. It may have moved or no longer
          exists—let&apos;s get you back on the right route.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C20B68] px-6 py-3 text-sm font-bold text-white hover:bg-[#A30856] transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <a
            href={PRIMARY_CALL_URL}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#246B79] px-6 py-3 text-sm font-bold text-white hover:bg-[#1B535E] transition-colors min-h-[44px]"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>Call Vinayaga</span>
          </a>
        </div>
      </div>
    </main>
  );
}
