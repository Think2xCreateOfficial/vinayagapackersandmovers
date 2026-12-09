export const MOTION_TOKENS = {
  duration: {
    fast: 0.35,
    normal: 0.55,
    heroText: 0.5,
    truck: 0.85,
  },
  ease: {
    out: "power3.out",
    smooth: "power2.out",
  },
  stagger: {
    cards: 0.06,
    heroText: 0.08,
    steps: 0.09,
  },
  distance: {
    revealY: 18,
    truckDesktopX: -52,
    truckMobileX: -20,
  },
} as const;
