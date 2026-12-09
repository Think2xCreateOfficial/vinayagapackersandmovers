"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ANIMATION_CONFIG } from "./animationConfig";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  yOffset?: number;
  duration?: number;
  delay?: number;
}

export function ScrollReveal({
  children,
  className = "",
  yOffset = ANIMATION_CONFIG.distance.revealY,
  duration = ANIMATION_CONFIG.duration.normal,
  delay = 0,
}: ScrollRevealProps) {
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

    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.disconnect();
          if (typeof el.animate === "function") {
            el.animate(
              [
                { opacity: 0.2, transform: `translate3d(0, ${yOffset}px, 0)` },
                { opacity: 1, transform: "translate3d(0, 0, 0)" },
              ],
              {
                duration: Math.round(duration * 1000),
                delay: Math.round(delay * 1000),
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                fill: "backwards",
              }
            );
          }
          break;
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [yOffset, duration, delay]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
