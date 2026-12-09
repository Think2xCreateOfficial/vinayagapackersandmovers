"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { Expand, ImageOff } from "lucide-react";
import { GalleryLightbox } from "@/components/gallery/GalleryLightbox";
import { GALLERY_ITEMS } from "@/data/gallery";
import { logClientError } from "@/lib/error-handling/logger";

export function GalleryGrid() {
  const orderedItems = [...GALLERY_ITEMS].sort((a, b) => a.sortOrder - b.sortOrder);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const handleImageError = (id: string, src: string) => {
    logClientError({
      category: "IMAGE_LOAD",
      error: new Error(`Gallery preview failed to load`),
      context: { assetId: id, src },
    });
    setFailedIds((prev) => ({ ...prev, [id]: true }));
  };

  const openLightbox = (index: number, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    lastTriggerRef.current?.focus();
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? 0 : prev === 0 ? orderedItems.length - 1 : prev - 1
    );
  }, [orderedItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? 0 : prev === orderedItems.length - 1 ? 0 : prev + 1
    );
  }, [orderedItems.length]);

  return (
    <section aria-label="Moving Photography Gallery" className="w-full pb-12 sm:pb-16 bg-white">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[230px] sm:auto-rows-[250px] gap-4">
          {orderedItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => openLightbox(idx, e.currentTarget)}
              aria-label={`View photo: ${item.alt}`}
              className={`group relative overflow-hidden rounded-xl bg-[#F5F6F7] focus-visible:ring-2 focus-visible:ring-[#246B79] ${
                item.aspectClass ?? ""
              }`}
            >
              {failedIds[item.id] ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-[#EAF3F7] text-[#30234F]">
                  <ImageOff className="w-6 h-6 text-[#246B79] mb-2" aria-hidden="true" />
                  <span className="text-xs font-semibold">Preview unavailable</span>
                </div>
              ) : (
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  onError={() => handleImageError(item.id, item.image)}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              )}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#30234F]/0 group-hover:bg-[#30234F]/20 transition-colors duration-300"
              />

              <span
                aria-hidden="true"
                className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/90 text-[#30234F] flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity shadow-sm"
              >
                <Expand className="w-4 h-4" />
              </span>
            </button>
          ))}
        </div>
      </div>

      <GalleryLightbox
        items={orderedItems}
        activeIndex={lightboxIndex}
        onClose={closeLightbox}
        onPrev={showPrev}
        onNext={showNext}
      />
    </section>
  );
}
