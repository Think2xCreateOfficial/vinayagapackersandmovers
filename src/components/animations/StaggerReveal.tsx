"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ANIMATION_CONFIG } from "./animationConfig";

interface StaggerRevealProps {
  children: ReactNode;
  className?: string;
  selector?: string;
  stagger?: number;
  yOffset?: number;
  desktopOnly?: boolean;
}

export function StaggerReveal({
  children,
  className = "",
  selector = "[data-stagger-item]",
  stagger = ANIMATION_CONFIG.stagger.cards,
  yOffset = ANIMATION_CONFIG.distance.revealY,
  desktopOnly = false,
}: StaggerRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof window === "undefined") return;

    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    if (
      desktopOnly &&
      typeof window.matchMedia === "function" &&
      !window.matchMedia("(min-width: 768px)").matches
    ) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") return;

    const items = Array.from(el.querySelectorAll<HTMLElement>(selector));
    if (items.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.disconnect();
          items.forEach((item, index) => {
            if (typeof item.animate !== "function") return;
            item.animate(
              [
                { opacity: 0.2, transform: `translate3d(0, ${yOffset}px, 0)` },
                { opacity: 1, transform: "translate3d(0, 0, 0)" },
              ],
              {
                duration: Math.round(ANIMATION_CONFIG.duration.normal * 1000),
                delay: Math.min(index * Math.round(stagger * 1000), 360),
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                fill: "backwards",
              }
            );
          });
          break;
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [selector, stagger, yOffset, desktopOnly]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
