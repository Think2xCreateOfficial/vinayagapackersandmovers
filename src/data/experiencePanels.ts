import type { ExperiencePanelItem } from "@/types";

export const EXPERIENCE_PANELS: ExperiencePanelItem[] = [
  {
    id: "fleet",
    title: "Modern Moving Fleet",
    description:
      "Clean, well-maintained moving vehicles to handle residential, commercial and long-distance relocation requirements.",
    image: "/images/home/fleet/vinayaga-moving-fleet.webp",
    imageAlt:
      "Fleet of Indian closed-container commercial moving trucks parked cleanly for residential and business relocation",
    defaultService: "Long Distance Moving",
  },
  {
    id: "packing",
    title: "Quality Packing Materials",
    description:
      "Quality packing materials designed to help protect furniture, appliances and personal belongings throughout the moving process.",
    image: "/images/home/packing/vinayaga-packing-materials.webp",
    imageAlt:
      "Corrugated cardboard boxes, bubble wrap rolls, packing tape, and protective blankets for safe relocation",
    defaultService: "Packing Services",
  },
];
