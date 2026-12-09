export const ANIMATION_CONFIG = {
  duration: {
    fast: 0.35,
    normal: 0.65,
    slow: 0.85,
    truck: 0.9,
  },
  ease: {
    out: "power3.out",
    smooth: "power2.out",
    none: "none",
  },
  stagger: {
    tight: 0.06,
    trust: 0.08,
    cards: 0.09,
    form: 0.05,
  },
  distance: {
    revealY: 22,
    mobileRevealY: 14,
    truckDesktopX: -56,
    truckMobileX: -20,
    parallaxDesktop: 28,
    parallaxMobile: 10,
  },
} as const;
