import type { PropertyType, ServiceItem } from "@/types";

export const PROPERTY_TYPE_OPTIONS: PropertyType[] = [
  "House",
  "Apartment",
  "Villa",
  "Office",
  "Commercial Space",
  "Other",
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "residential-moving",
    title: "Residential Moving",
    shortTitle: "Residential Moving",
    description:
      "Household shifting for apartments, independent houses, and villas across Coimbatore.",
    image: "/images/services/residential-moving.webp",
    imageAlt: "Modern two-story residential home representing residential moving services",
    enquiryValue: "Residential Moving",
    defaultPropertyType: "House",
  },
  {
    id: "long-distance-moving",
    title: "Long Distance Moving",
    shortTitle: "Long Distance Moving",
    description:
      "Intercity and interstate relocation planning tailored to your moving route and schedule.",
    image: "/images/services/long-distance-moving.webp",
    imageAlt: "Cargo moving truck travelling along an open highway for long distance moving",
    enquiryValue: "Long Distance Moving",
    defaultPropertyType: "House",
  },
  {
    id: "commercial-moving",
    title: "Commercial Moving",
    shortTitle: "Commercial Moving",
    description:
      "Office and commercial space relocation coordinated to fit your business timeline.",
    image: "/images/services/commercial-moving.webp",
    imageAlt: "Bright modern corporate office interior representing commercial moving",
    enquiryValue: "Commercial Moving",
    defaultPropertyType: "Office",
  },
  {
    id: "portable-storage",
    title: "Portable Storage",
    shortTitle: "Portable Storage",
    description:
      "Enquire with our team regarding storage options and short-term holding arrangements.",
    image: "/images/services/portable-storage.webp",
    imageAlt: "Clean modern glass logistics and storage facility exterior",
    enquiryValue: "Portable Storage",
    defaultPropertyType: "Other",
  },
  {
    id: "loading-services",
    title: "Loading Services",
    shortTitle: "Loading Services",
    description:
      "Dedicated loading assistance for household furniture, appliances, and packed boxes.",
    image: "/images/services/loading-services.webp",
    imageAlt: "Mover wheeling neatly stacked cardboard boxes on a hand trolley",
    enquiryValue: "Loading Services",
    defaultPropertyType: "House",
  },
  {
    id: "unloading-services",
    title: "Unloading Services",
    shortTitle: "Unloading Services",
    description:
      "Careful unloading and placement assistance at your destination.",
    image: "/images/services/unloading-services.webp",
    imageAlt: "Mover unloading sealed cardboard moving boxes inside a bright home",
    enquiryValue: "Unloading Services",
    defaultPropertyType: "House",
  },
  {
    id: "packing-services",
    title: "Packing Services",
    shortTitle: "Packing Services",
    description:
      "Structured packing assistance for household goods, fragile items, and office equipment.",
    image: "/images/services/packing-services.webp",
    imageAlt: "Neatly packed and taped brown cardboard moving boxes in a sunlit room",
    enquiryValue: "Packing Services",
    defaultPropertyType: "House",
  },
];
