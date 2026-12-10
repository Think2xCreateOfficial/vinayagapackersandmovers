"use client";

import { useCallback, useRef, useState } from "react";
import { Expand } from "lucide-react";
import { AppImage } from "@/components/common/AppImage";
import { GalleryLightbox } from "@/components/gallery/GalleryLightbox";
import { GALLERY_ITEMS } from "@/data/gallery";

export function GalleryGrid() {
  const orderedItems = [...GALLERY_ITEMS].sort((a, b) => a.sortOrder - b.sortOrder);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 grid-flow-dense auto-rows-[240px] sm:auto-rows-[250px] gap-4">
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
              <AppImage
                src={item.image}
                alt={item.alt}
                fill
                priority={idx < 3}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />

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
