"use client";

import { useEffect, useRef, type RefObject } from "react";

interface UseHeroEntranceOptions {
  scopeRef: RefObject<HTMLElement | null>;
}

/**
 * Zero-CLS truck entrance using GPU-only horizontal translation on the branded vehicle container,
 * keeping above-the-fold text 100% layout-stable for optimal LCP & CLS.
 */
export function useHeroEntrance({ scopeRef }: UseHeroEntranceOptions) {
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope || hasPlayedRef.current || typeof window === "undefined") return;

    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    hasPlayedRef.current = true;
    const truckEl = scope.querySelector<HTMLElement>("[data-hero-animate='truck']");
    if (!truckEl || typeof truckEl.animate !== "function") return;

    const isDesktop = window.innerWidth >= 768;
    const offsetX = isDesktop ? 42 : 20;

    truckEl.animate(
      [
        { transform: `translate3d(${offsetX}px, 0, 0)` },
        { transform: "translate3d(0, 0, 0)" },
      ],
      {
        duration: 620,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "backwards",
      }
    );
  }, [scopeRef]);
}
