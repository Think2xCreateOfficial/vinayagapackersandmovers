"use client";

import { useEffect } from "react";
import { BUSINESS_INFO } from "@/data/business";
import { logClientError } from "@/lib/error-handling/logger";
import { PRIMARY_CALL_URL } from "@/utils/contact";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    logClientError({
      category: "GLOBAL_ERROR",
      error,
      context: { digest: error.digest },
    });
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#EFF8FD] text-[#17164B] flex items-center justify-center p-4 font-sans">
        <div className="max-w-md w-full rounded-2xl bg-white border border-[#DCE7EF] p-6 text-center shadow-sm">
          <h1 className="text-xl font-extrabold">{BUSINESS_INFO.name}</h1>
          <p className="mt-2 text-sm text-[#4D5570]">
            Our service is temporarily unavailable. Please try again shortly or call our team directly.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="rounded-full bg-[#C20B68] px-5 py-2.5 text-sm font-bold text-white"
            >
              Reload Page
            </button>
            <a
              href={PRIMARY_CALL_URL}
              className="rounded-full bg-[#246B79] px-5 py-2.5 text-sm font-bold text-white"
            >
              Call {BUSINESS_INFO.phone}
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
