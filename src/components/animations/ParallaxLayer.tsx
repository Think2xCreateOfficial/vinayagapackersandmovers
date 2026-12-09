"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, registerGsapPlugins } from "@/animations/gsap";
import { ANIMATION_CONFIG } from "./animationConfig";

interface ParallaxLayerProps {
  children: ReactNode;
  className?: string;
  speedY?: number;
  speedX?: number;
}

/**
 * Restrained scroll-linked parallax wrapper.
 * Initializes lazily after first paint so below-the-fold scroll triggers never block initial hydration.
 */
export function ParallaxLayer({
  children,
  className = "",
  speedY = ANIMATION_CONFIG.distance.parallaxDesktop,
  speedX = 0,
}: ParallaxLayerProps) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = layerRef.current;
    if (!el || typeof window === "undefined") return;

    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let revert: (() => void) | undefined;
    let idleHandle: number | undefined;
    let timeoutHandle: number | undefined;

    const initParallax = () => {
      registerGsapPlugins();
      const mm = gsap.matchMedia();
      mm.add(
        {
          isDesktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
          isMobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { isDesktop } = context.conditions as { isDesktop: boolean };
          const factor = isDesktop ? 1 : 0.35;

          gsap.fromTo(
            el,
            { y: -speedY * 0.5 * factor, x: -speedX * 0.5 * factor },
            {
              y: speedY * 0.5 * factor,
              x: speedX * 0.5 * factor,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        }
      );
      revert = () => mm.revert();
    };

    const winWithIdle = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof winWithIdle.requestIdleCallback === "function") {
      idleHandle = winWithIdle.requestIdleCallback(initParallax, { timeout: 1200 });
    } else {
      timeoutHandle = window.setTimeout(initParallax, 450);
    }

    return () => {
      if (idleHandle !== undefined && typeof winWithIdle.cancelIdleCallback === "function") {
        winWithIdle.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle !== undefined) {
        window.clearTimeout(timeoutHandle);
      }
      revert?.();
    };
  }, [speedX, speedY]);

  return (
    <div ref={layerRef} className={className}>
      {children}
    </div>
  );
}
