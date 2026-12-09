"use client";

import { useEffect, useState } from "react";
import { Phone, RefreshCw } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { logClientError } from "@/lib/error-handling/logger";
import { PRIMARY_CALL_URL, QUICK_WHATSAPP_URL } from "@/utils/contact";

interface RouteErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function RouteError({ error, reset }: RouteErrorProps) {
  const [safeMessage, setSafeMessage] = useState(
    "Something went wrong. Please refresh the page or contact our team for assistance."
  );

  useEffect(() => {
    const result = logClientError({
      category: "RENDER_ERROR",
      error,
      context: { digest: error.digest },
    });
    setSafeMessage(result.userMessage);
  }, [error]);

  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-[#EFF8FD]">
      <div className="max-w-lg w-full rounded-2xl bg-white border border-[#DCE7EF] p-6 sm:p-8 text-center shadow-sm">
        <h1 className="text-xl sm:text-2xl font-extrabold text-[#17164B]">
          Something went wrong loading this page
        </h1>
        <p className="mt-2.5 text-sm text-[#4D5570] leading-relaxed">
          {safeMessage} If you need immediate moving assistance in {BUSINESS_INFO.city}, you can
          call or message us directly below.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-full bg-[#C20B68] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#A30856] transition-colors min-h-[44px]"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>

          <a
            href={PRIMARY_CALL_URL}
            className="inline-flex items-center gap-2 rounded-full bg-[#246B79] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#1B535E] transition-colors min-h-[44px]"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>{BUSINESS_INFO.phone}</span>
          </a>
        </div>

        <p className="mt-4 text-xs text-[#4D5570]">
          Or{" "}
          <a
            href={QUICK_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#246B79] underline hover:text-[#A92C68]"
          >
            message us on WhatsApp
          </a>
          .
        </p>
      </div>
    </main>
  );
}
