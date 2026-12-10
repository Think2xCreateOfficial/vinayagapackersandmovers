import type { CategoryOption, ExperienceCard, RequirementCardItem } from "@/types";

export const CATEGORY_OPTIONS: CategoryOption[] = [
  {
    id: "home-relocation",
    label: "Home Relocation",
    description: "Coordinated moving enquiries for apartments, independent homes, and villas.",
    showcaseCaption: "Home Relocation — Residential shifting from packing to placement.",
    defaultService: "Residential Moving",
    defaultPropertyType: "House",
  },
  {
    id: "business-relocation",
    label: "Business Relocation",
    description: "Office desks, IT equipment, and commercial workspace moving enquiries.",
    showcaseCaption: "Business Relocation — Organized office and commercial space moves.",
    defaultService: "Commercial Moving",
    defaultPropertyType: "Office",
  },
  {
    id: "long-distance",
    label: "Long Distance Moving",
    description: "Intercity and interstate relocation planning across routes from Coimbatore.",
    showcaseCaption: "Long Distance Moving — Planned transit across cities and states.",
    defaultService: "Long Distance Moving",
    defaultPropertyType: "House",
  },
];

export const REQUIREMENT_CARDS: RequirementCardItem[] = [
  {
    id: "home-relocation",
    title: "Home Relocation",
    description: "Move to a new home with complete peace of mind.",
    defaultService: "Residential Moving",
    defaultPropertyType: "House",
  },
  {
    id: "business-relocation",
    title: "Business Relocation",
    description: "Keep your business moving forward.",
    defaultService: "Commercial Moving",
    defaultPropertyType: "Office",
  },
  {
    id: "long-distance",
    title: "Long Distance Moving",
    description: "Safe and reliable moves across distances.",
    defaultService: "Long Distance Moving",
    defaultPropertyType: "House",
  },
];

export const MOVING_EXPERIENCE_CARDS: ExperienceCard[] = [
  {
    id: "exp-residential",
    title: "Residential Moves",
    subtitle: "For apartments to villas.",
    image: "/images/moving-process/residential-moves.webp",
    imageAlt: "Contemporary residential home exterior representing apartment and villa moves",
    defaultService: "Residential Moving",
    defaultPropertyType: "Villa",
  },
  {
    id: "exp-commercial",
    title: "Commercial Moves",
    subtitle: "For businesses of all sizes.",
    image: "/images/moving-process/commercial-moves.webp",
    imageAlt: "Modern corporate office workspace representing commercial office moves",
    defaultService: "Commercial Moving",
    defaultPropertyType: "Office",
  },
  {
    id: "exp-long-distance",
    title: "Long Distance Moves",
    subtitle: "For cities and states.",
    image: "/images/moving-process/long-distance-moves.webp",
    imageAlt: "Indian commercial closed-body moving truck travelling along a highway for intercity and interstate moves",
    defaultService: "Long Distance Moving",
    defaultPropertyType: "House",
  },
];
