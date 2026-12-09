import type { TestimonialItem } from "@/types";

/**
 * Verified customer reviews supplied and approved by Vinayaga Packers & Movers.
 * Keep empty until real verified customer feedback is provided (no fabricated reviews or ratings).
 */
export const VERIFIED_TESTIMONIALS: TestimonialItem[] = [];

export const TESTIMONIAL_EMPTY_SLOTS = [
  {
    id: "slot-1",
    category: "Residential Shifting",
    title: "Verified Household Move Reviews",
    body: "Verified customer feedback from Coimbatore apartment, villa, and house shifting moves will appear here once approved for publication.",
  },
  {
    id: "slot-2",
    category: "Commercial Relocation",
    title: "Verified Office Move Reviews",
    body: "Feedback from business and office relocation clients served by our Coimbatore team will be featured here as reviews are verified.",
  },
  {
    id: "slot-3",
    category: "Long Distance & Packing",
    title: "Verified Intercity Move Reviews",
    body: "Customer stories covering packing, loading, unloading, and intercity transit will be published here once confirmed.",
  },
];
