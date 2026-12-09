export interface BusinessInfo {
  name: string;
  shortName: string;
  owner: string;
  phone: string;
  alternatePhone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  addressLines: string[];
  city: string;
  state: string;
  postalCode: string;
  country: string;
  tagline: string;
}

export type ServiceId =
  | "residential-moving"
  | "long-distance-moving"
  | "commercial-moving"
  | "portable-storage"
  | "loading-services"
  | "unloading-services"
  | "packing-services";

export type CategoryId = "home-relocation" | "business-relocation" | "long-distance";

export interface ServiceItem {
  id: ServiceId;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  enquiryValue: string;
  defaultPropertyType: PropertyType;
}

export interface CategoryOption {
  id: CategoryId;
  label: string;
  description: string;
  showcaseCaption: string;
  defaultService: string;
  defaultPropertyType: PropertyType;
}

export interface RequirementCardItem {
  id: CategoryId;
  title: string;
  description: string;
  defaultService: string;
  defaultPropertyType: PropertyType;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface ExperienceCard {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  defaultService: string;
  defaultPropertyType: PropertyType;
}

export interface ExperiencePanelItem {
  id: "fleet" | "packing";
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  defaultService: string;
}

export type WhyChooseUsIconId =
  | "experienced"
  | "handling"
  | "fixed-quote"
  | "insured"
  | "on-time"
  | "clean-trucks"
  | "local-team";

export interface WhyChooseUsItem {
  id: WhyChooseUsIconId;
  label: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  customerName: string;
  rating?: number;
  serviceCategory?: string;
  source?: string;
}

export interface NavigationLink {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export type PropertyType =
  | "House"
  | "Apartment"
  | "Villa"
  | "Office"
  | "Commercial Space"
  | "Other";

export interface QuoteFormValues {
  name: string;
  contactNumber: string;
  serviceType: string;
  movingFrom: string;
  movingTo: string;
  movingDate: string;
  additionalDetails: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
  category: string;
  title: string;
  description: string;
  sortOrder: number;
  aspectClass?: string;
}

export type QuoteFormErrors = Partial<Record<keyof QuoteFormValues, string>>;
