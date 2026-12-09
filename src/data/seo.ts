const DEFAULT_SITE_URL = "https://vinayagapackersandmovers.onslate.in";

const resolvedSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : DEFAULT_SITE_URL)
).replace(/\/$/, "");

export const SEO_CONFIG = {
  title: "Packers and Movers in Coimbatore | Vinayaga Packers & Movers",
  description:
    "Looking for reliable packers and movers in Coimbatore? Enquire with Vinayaga Packers & Movers for residential, commercial, long-distance moving, portable storage, packing, loading, and unloading services.",
  keywords: [
    "Packers and Movers in Coimbatore",
    "Vinayaga Packers and Movers",
    "House Shifting Services in Coimbatore",
    "Residential Moving Services Coimbatore",
    "Commercial Moving Services Coimbatore",
    "Long Distance Packers and Movers Coimbatore",
    "Packing Loading and Unloading Services Coimbatore",
  ],
  ogImage: "/images/og/vinayaga-packers-movers-og.webp",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt:
    "Vinayaga Packers & Movers — Reliable Packers & Movers in Coimbatore | Safe Move. Smooth Move. Happy Move.",
  siteUrl: resolvedSiteUrl,
  metadataBaseUrl: resolvedSiteUrl,
  routes: {
    about: {
      title: "About Vinayaga Packers & Movers | Coimbatore Moving Partner",
      description:
        "Learn about Vinayaga Packers & Movers in Coimbatore, led by M. Kamaraj. Explore residential, commercial, long-distance relocation, portable storage, packing, loading, and unloading services.",
    },
    gallery: {
      title: "Moving Services Gallery in Coimbatore | Vinayaga Packers & Movers",
      description:
        "Explore residential, commercial, packing, loading, storage, and relocation visuals showcasing services offered by Vinayaga Packers & Movers in Coimbatore.",
    },
  },
};
