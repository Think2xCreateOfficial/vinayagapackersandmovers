/*
 * From Uiverse.io by yeisonordonez - https://uiverse.io/yeisonordonez/short-owl-85
 * MIT License, Copyright (c) yeisonordonez (Yeison Ordoñez)
 */

"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { usePathname } from "next/navigation";
import styles from "./DeliveryTruckLoader.module.css";

const SUPPORTED_ROUTES = new Set(["/", "/about", "/gallery"]);
const ROUTE_FLICKER_DELAY_MS = 100;
const MIN_DISPLAY_MS = 420;
const EXIT_FADE_MS = 220;
const MAX_SAFETY_TIMEOUT_MS = 1800;
const POPSTATE_GRACE_MS = 700;

const OVERLAY_CRITICAL_STYLE: CSSProperties = {
  position: "fixed",
  inset: 0,
  zIndex: 99999,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  background: "radial-gradient(circle at 50% 42%, #ffffff 0%, #eaf3f7 100%)",
  overflow: "hidden",
};

function normalizePathname(path: string): string {
  if (path.length > 1 && path.endsWith("/")) {
    return path.slice(0, -1);
  }
  return path || "/";
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

async function waitForDocumentReady(): Promise<void> {
  if (typeof document === "undefined") return;

  if (document.readyState !== "complete") {
    await new Promise<void>((resolve) => {
      const done = () => {
        window.removeEventListener("load", done);
        resolve();
      };
      window.addEventListener("load", done, { once: true });
      window.setTimeout(done, 1500);
    });
  }

  if (document.fonts && typeof document.fonts.ready?.then === "function") {
    await Promise.race([
      document.fonts.ready.then(() => undefined),
      new Promise<void>((resolve) => window.setTimeout(resolve, 250)),
    ]);
  }

  const priorityHeroImages = Array.from(
    document.querySelectorAll<HTMLImageElement>("img[fetchpriority='high'], main section img")
  ).slice(0, 1);

  if (priorityHeroImages.length > 0) {
    await Promise.race([
      Promise.all(
        priorityHeroImages.map((img) => {
          if (img.complete && img.naturalWidth > 0) return Promise.resolve();
          return new Promise<void>((resolve) => {
            const finish = () => resolve();
            img.addEventListener("load", finish, { once: true });
            img.addEventListener("error", finish, { once: true });
          });
        })
      ),
      new Promise<void>((resolve) => window.setTimeout(resolve, 500)),
    ]);
  }
}

export function DeliveryTruckLoader() {
  const pathname = normalizePathname(usePathname() || "/");

  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  const isVisibleRef = useRef(true);
  const currentPathnameRef = useRef(pathname);
  const pendingNavigationTargetRef = useRef<string | null>(null);
  const isPopstateRef = useRef(false);
  const shownAtRef = useRef<number>(Date.now());
  const previousBodyOverflowRef = useRef<string | null>(null);
  const scrollLockedRef = useRef(false);

  const flickerTimerRef = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const unmountTimerRef = useRef<number | null>(null);
  const safetyTimerRef = useRef<number | null>(null);
  const popstateTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (flickerTimerRef.current !== null) {
      window.clearTimeout(flickerTimerRef.current);
      flickerTimerRef.current = null;
    }
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    if (unmountTimerRef.current !== null) {
      window.clearTimeout(unmountTimerRef.current);
      unmountTimerRef.current = null;
    }
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const unlockScroll = useCallback(() => {
    if (typeof document === "undefined" || !scrollLockedRef.current) return;
    document.body.style.overflow = previousBodyOverflowRef.current ?? "";
    previousBodyOverflowRef.current = null;
    scrollLockedRef.current = false;
  }, []);

  const lockScroll = useCallback(() => {
    if (typeof document === "undefined" || scrollLockedRef.current) return;
    previousBodyOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    scrollLockedRef.current = true;
  }, []);

  const dismissLoader = useCallback(
    (respectMinimumDisplay = true) => {
      pendingNavigationTargetRef.current = null;
      if (flickerTimerRef.current !== null) {
        window.clearTimeout(flickerTimerRef.current);
        flickerTimerRef.current = null;
      }
      if (safetyTimerRef.current !== null) {
        window.clearTimeout(safetyTimerRef.current);
        safetyTimerRef.current = null;
      }

      if (!isVisibleRef.current) return;

      const fadeDuration = prefersReducedMotion() ? 120 : EXIT_FADE_MS;
      const elapsed = Date.now() - shownAtRef.current;
      const minDisplay = prefersReducedMotion() || !respectMinimumDisplay ? 0 : MIN_DISPLAY_MS;
      const remaining = Math.max(0, minDisplay - elapsed);

      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
      if (unmountTimerRef.current !== null) {
        window.clearTimeout(unmountTimerRef.current);
      }

      exitTimerRef.current = window.setTimeout(() => {
        setIsExiting(true);
        unlockScroll();

        unmountTimerRef.current = window.setTimeout(() => {
          isVisibleRef.current = false;
          setIsVisible(false);
          setIsExiting(false);
        }, fadeDuration);
      }, remaining);
    },
    [unlockScroll]
  );

  const activateLoader = useCallback(() => {
    if (unmountTimerRef.current !== null) {
      window.clearTimeout(unmountTimerRef.current);
      unmountTimerRef.current = null;
    }
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }

    shownAtRef.current = Date.now();
    isVisibleRef.current = true;
    setIsExiting(false);
    setIsVisible(true);
    lockScroll();

    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
    }
    safetyTimerRef.current = window.setTimeout(() => {
      dismissLoader(false);
    }, MAX_SAFETY_TIMEOUT_MS);
  }, [dismissLoader, lockScroll]);

  // Initial application load readiness
  useEffect(() => {
    let cancelled = false;
    lockScroll();

    safetyTimerRef.current = window.setTimeout(() => {
      if (!cancelled) dismissLoader(false);
    }, MAX_SAFETY_TIMEOUT_MS);

    void waitForDocumentReady().then(() => {
      if (cancelled) return;
      rafRef.current = window.requestAnimationFrame(() => {
        if (!cancelled) {
          dismissLoader(true);
        }
      });
    });

    return () => {
      cancelled = true;
      clearTimers();
      unlockScroll();
    };
  }, [clearTimers, dismissLoader, lockScroll, unlockScroll]);

  // Respond to route commit & history back/forward navigation
  useEffect(() => {
    const previous = currentPathnameRef.current;
    currentPathnameRef.current = pathname;

    if (previous === pathname) {
      return;
    }

    // Cancel pending anti-flicker trigger if route settled quickly
    if (flickerTimerRef.current !== null) {
      window.clearTimeout(flickerTimerRef.current);
      flickerTimerRef.current = null;
    }

    if (isVisibleRef.current) {
      let cancelled = false;
      rafRef.current = window.requestAnimationFrame(() => {
        if (!cancelled) {
          dismissLoader(!isPopstateRef.current);
        }
      });
      return () => {
        cancelled = true;
      };
    }

    pendingNavigationTargetRef.current = null;
    return undefined;
  }, [dismissLoader, pathname]);

  // Intercept internal route clicks for smooth transition feedback without flicker
  useEffect(() => {
    function handleDocumentClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      if (isPopstateRef.current) return;

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:")
      ) {
        return;
      }

      let parsedUrl: URL;
      try {
        parsedUrl = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (parsedUrl.origin !== window.location.origin) return;

      const nextPath = normalizePathname(parsedUrl.pathname);
      if (nextPath === currentPathnameRef.current) return;
      if (!SUPPORTED_ROUTES.has(nextPath)) return;

      pendingNavigationTargetRef.current = nextPath;

      if (flickerTimerRef.current !== null) {
        window.clearTimeout(flickerTimerRef.current);
      }

      flickerTimerRef.current = window.setTimeout(() => {
        flickerTimerRef.current = null;
        if (
          pendingNavigationTargetRef.current === nextPath &&
          currentPathnameRef.current !== nextPath &&
          !isPopstateRef.current
        ) {
          activateLoader();
        }
      }, ROUTE_FLICKER_DELAY_MS);
    }

    function handlePopState() {
      isPopstateRef.current = true;
      pendingNavigationTargetRef.current = null;

      if (flickerTimerRef.current !== null) {
        window.clearTimeout(flickerTimerRef.current);
        flickerTimerRef.current = null;
      }

      if (isVisibleRef.current) {
        dismissLoader(false);
      }

      if (popstateTimerRef.current !== null) {
        window.clearTimeout(popstateTimerRef.current);
      }
      popstateTimerRef.current = window.setTimeout(() => {
        isPopstateRef.current = false;
        popstateTimerRef.current = null;
      }, POPSTATE_GRACE_MS);
    }

    document.addEventListener("click", handleDocumentClick, true);
    window.addEventListener("popstate", handlePopState);

    return () => {
      document.removeEventListener("click", handleDocumentClick, true);
      window.removeEventListener("popstate", handlePopState);
      if (popstateTimerRef.current !== null) {
        window.clearTimeout(popstateTimerRef.current);
        popstateTimerRef.current = null;
      }
    };
  }, [activateLoader, dismissLoader]);

  if (!isVisible) {
    return null;
  }

  return (
    <div
      data-testid="vinayaga-delivery-loader"
      data-state={isExiting ? "exiting" : "active"}
      role="status"
      aria-live="polite"
      aria-busy={!isExiting}
      aria-label="Loading Vinayaga Packers and Movers"
      aria-hidden={isExiting}
      style={
        isExiting
          ? { ...OVERLAY_CRITICAL_STYLE, opacity: 0, pointerEvents: "none" }
          : OVERLAY_CRITICAL_STYLE
      }
      className={`${styles.vinayagaLoaderOverlay} ${
        isExiting ? styles.vinayagaLoaderOverlayExiting : ""
      }`}
    >
      <div className={styles.vinayagaLoaderViewport} aria-hidden="true">
        <div className={styles.vinayagaLoaderStage}>
          <div className={styles.vinayagaLoaderCar}>
            <div className={styles.vinayagaLoaderWindow} />
            <div className={styles.vinayagaLoaderCargoDetails} />
            <div className={styles.vinayagaLoaderBrandPlate}>
              <span className={styles.vinayagaLoaderBrandPrimary}>VINAYAGA</span>
              <span className={styles.vinayagaLoaderBrandSecondary}>PACKERS &amp; MOVERS</span>
            </div>
            <div className={styles.vinayagaLoaderDoor} />
            <div className={styles.vinayagaLoaderLights} />
          </div>
          <div className={`${styles.vinayagaLoaderWheels} ${styles.vinayagaLoaderWheels1}`} />
          <div className={`${styles.vinayagaLoaderWheels} ${styles.vinayagaLoaderWheels2}`} />
          <div className={styles.vinayagaLoaderStreet} />
          <div className={styles.vinayagaLoaderPost} />
        </div>
      </div>

      <div className={styles.vinayagaLoaderCopy}>
        <p className={styles.vinayagaLoaderTitle}>Moving Your Experience Forward</p>
        <p className={styles.vinayagaLoaderSubtitle}>
          Preparing a smoother moving experience...
        </p>
      </div>
    </div>
  );
}
