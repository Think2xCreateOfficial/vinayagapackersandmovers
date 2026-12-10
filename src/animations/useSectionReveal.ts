"use client";

import { useEffect, type RefObject } from "react";

interface UseSectionRevealOptions {
  scopeRef: RefObject<HTMLElement | null>;
  selector?: string;
  stagger?: number;
  yOffset?: number;
  desktopOnly?: boolean;
}

export type MobileSlideVariant =
  | "ribbon-left"
  | "diagonal-alternate"
  | "editorial-depth";

interface UseMobileSlideRevealOptions {
  scopeRef: RefObject<HTMLElement | null>;
  variant: MobileSlideVariant;
  selector?: string;
}

const MOBILE_QUERY = "(max-width: 767px)";
const DESKTOP_QUERY = "(min-width: 768px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia(REDUCED_MOTION_QUERY).matches
  );
}

function buildMobileSlideFrames(
  variant: MobileSlideVariant,
  index: number
): { keyframes: Keyframe[]; options: KeyframeAnimationOptions } {
  switch (variant) {
    case "ribbon-left":
      return {
        keyframes: [
          { opacity: 0.15, transform: "translate3d(44px, 0, 0) scale(0.96)" },
          { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
        ],
        options: {
          duration: 820,
          delay: Math.min(index * 95, 520),
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          fill: "backwards",
        },
      };
    case "diagonal-alternate": {
      const horizontalOffset = index % 2 === 0 ? -24 : 24;
      return {
        keyframes: [
          {
            opacity: 0.12,
            transform: `translate3d(${horizontalOffset}px, 34px, 0) scale(0.94)`,
          },
          { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
        ],
        options: {
          duration: 940,
          delay: Math.min(index * 115, 580),
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "backwards",
        },
      };
    }
    case "editorial-depth":
      return {
        keyframes: [
          { opacity: 0.15, transform: "translate3d(0, 42px, 0) scale(0.95)" },
          { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
        ],
        options: {
          duration: 1000,
          delay: Math.min(index * 110, 330),
          easing: "cubic-bezier(0.19, 1, 0.22, 1)",
          fill: "backwards",
        },
      };
  }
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
  desktopOnly = false,
}: UseSectionRevealOptions) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope || typeof window === "undefined") return;
    if (prefersReducedMotion()) return;
    if (
      desktopOnly &&
      typeof window.matchMedia === "function" &&
      !window.matchMedia(DESKTOP_QUERY).matches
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
  }, [scopeRef, selector, stagger, yOffset, desktopOnly]);
}

/**
 * Mobile-only (< 768px) differentiated GPU-composited slide reveal hook.
 * Leaves tablet/desktop layouts untouched and respects `prefers-reduced-motion`.
 */
export function useMobileSlideReveal({
  scopeRef,
  variant,
  selector = "[data-mobile-slide]",
}: UseMobileSlideRevealOptions) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope || typeof window === "undefined") return;
    if (prefersReducedMotion()) return;
    if (
      typeof window.matchMedia !== "function" ||
      !window.matchMedia(MOBILE_QUERY).matches
    ) {
      return;
    }

    const targets = Array.from(scope.querySelectorAll<HTMLElement>(selector));
    if (targets.length === 0 || typeof IntersectionObserver === "undefined") return;

    const animations: Animation[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.disconnect();

          targets.forEach((el, index) => {
            if (typeof el.animate !== "function") return;
            const { keyframes, options } = buildMobileSlideFrames(variant, index);
            animations.push(el.animate(keyframes, options));
          });
          break;
        }
      },
      { rootMargin: "0px 0px -3% 0px", threshold: 0.01 }
    );

    observer.observe(scope);
    return () => {
      observer.disconnect();
      animations.forEach((anim) => anim.cancel());
    };
  }, [scopeRef, variant, selector]);
}

/**
 * Runs a mobile-only horizontal step/swipe slide transition when active card changes.
 */
export function triggerMobileHorizontalSlide(
  element: HTMLElement | null,
  direction: "next" | "prev"
): Animation | null {
  if (!element || typeof window === "undefined") return null;
  if (prefersReducedMotion()) return null;
  if (
    typeof window.matchMedia !== "function" ||
    !window.matchMedia(MOBILE_QUERY).matches
  ) {
    return null;
  }
  if (typeof element.animate !== "function") return null;

  const startX = direction === "next" ? 42 : -42;
  return element.animate(
    [
      { opacity: 0.18, transform: `translate3d(${startX}px, 0, 0) scale(0.98)` },
      { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
    ],
    {
      duration: 720,
      easing: "cubic-bezier(0.19, 1, 0.22, 1)",
      fill: "backwards",
    }
  );
}
