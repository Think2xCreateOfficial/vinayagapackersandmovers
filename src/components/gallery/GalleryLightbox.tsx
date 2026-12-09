"use client";

import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AppImage } from "@/components/common/AppImage";
import type { GalleryItem } from "@/types";

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: GalleryLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  const activeItem =
    activeIndex !== null && items[activeIndex] ? items[activeIndex] : null;

  useEffect(() => {
    if (!activeItem) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        onPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        onNext();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeItem, onClose, onPrev, onNext]);

  if (!activeItem || activeIndex === null) return null;

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (deltaX > 48) {
      onPrev();
    } else if (deltaX < -48) {
      onNext();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.alt}
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-50 bg-[#140F24]/94 backdrop-blur-xs flex items-center justify-center p-2 sm:p-6"
    >
      {/* Close Button */}
      <button
        ref={closeButtonRef}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close image viewer"
        className="fixed top-3 right-3 sm:top-5 sm:right-5 z-20 w-11 h-11 rounded-full bg-white/15 border border-white/25 text-white flex items-center justify-center hover:bg-[#A92C68] hover:border-[#A92C68] transition-colors"
      >
        <X className="w-5 h-5" aria-hidden="true" />
      </button>

      {/* Desktop Previous Button outside image */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label="Previous image"
        className="hidden md:flex fixed left-5 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/15 border border-white/25 text-white items-center justify-center hover:bg-[#A92C68] hover:border-[#A92C68] transition-colors"
      >
        <ChevronLeft className="w-6 h-6" aria-hidden="true" />
      </button>

      {/* Centered Large Image Frame */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex flex-col items-center justify-center max-w-[94vw] md:max-w-[82vw] max-h-[90vh]"
      >
        <div className="relative w-[92vw] md:w-[78vw] max-w-5xl h-[68vh] sm:h-[76vh] rounded-xl overflow-hidden bg-black/30">
          <AppImage
            src={activeItem.image}
            alt={activeItem.alt}
            fill
            priority
            sizes="(max-width: 768px) 94vw, 82vw"
            className="object-contain"
          />
        </div>

        {/* Counter + Mobile Touch Controls */}
        <div className="mt-3 flex items-center justify-center gap-4 text-white/90 text-xs font-semibold">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous image"
            className="md:hidden inline-flex items-center gap-1 rounded-full bg-white/15 px-4 py-2 text-xs font-bold text-white min-h-[40px]"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>Prev</span>
          </button>

          <span aria-live="polite">
            {activeIndex + 1} / {items.length}
          </span>

          <button
            type="button"
            onClick={onNext}
            aria-label="Next image"
            className="md:hidden inline-flex items-center gap-1 rounded-full bg-white/15 px-4 py-2 text-xs font-bold text-white min-h-[40px]"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Desktop Next Button outside image */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label="Next image"
        className="hidden md:flex fixed right-5 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/15 border border-white/25 text-white items-center justify-center hover:bg-[#A92C68] hover:border-[#A92C68] transition-colors"
      >
        <ChevronRight className="w-6 h-6" aria-hidden="true" />
      </button>
    </div>
  );
}
