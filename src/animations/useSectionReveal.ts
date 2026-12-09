"use client";

import { useEffect, type RefObject } from "react";

interface UseSectionRevealOptions {
  scopeRef: RefObject<HTMLElement | null>;
  selector?: string;
  stagger?: number;
  yOffset?: number;
}

/**
 * Lightweight, zero-reflow IntersectionObserver reveal for below-the-fold sections.
 * Respects `prefers-reduced-motion` and avoids synchronous layout reads on mount.
 */
export function useSectionReveal({
  scopeRef,
  selector = "[data-reveal]",
  stagger = 0.08,
  yOffset = 16,
}: UseSectionRevealOptions) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope || typeof window === "undefined") return;

    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") return;

    const targets = Array.from(scope.querySelectorAll<HTMLElement>(selector));
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.disconnect();

          targets.forEach((el, index) => {
            if (typeof el.animate !== "function") return;
            el.animate(
              [
                { opacity: 0.3, transform: `translate3d(0, ${yOffset}px, 0)` },
                { opacity: 1, transform: "translate3d(0, 0, 0)" },
              ],
              {
                duration: 460,
                delay: Math.min(index * Math.round(stagger * 1000), 360),
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                fill: "backwards",
              }
            );
          });
          break;
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.01 }
    );

    observer.observe(scope);
    return () => observer.disconnect();
  }, [scopeRef, selector, stagger, yOffset]);
}
