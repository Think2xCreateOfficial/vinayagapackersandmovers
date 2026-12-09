import { BUSINESS_INFO } from "@/data/business";

export function formatTelUrl(phone: string): string {
  const digits = phone.replace(/[^+\d]/g, "");
  return `tel:${digits}`;
}

export function formatMailtoUrl(email: string, subject?: string): string {
  if (!subject) {
    return `mailto:${email}`;
  }
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

export function formatWhatsAppUrl(message: string, targetNumber = BUSINESS_INFO.whatsappNumber): string {
  const cleanDigits = targetNumber.replace(/\D/g, "");
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export const PRIMARY_CALL_URL = formatTelUrl(BUSINESS_INFO.phone);
export const ALTERNATE_CALL_URL = formatTelUrl(BUSINESS_INFO.alternatePhone);
export const PRIMARY_EMAIL_URL = formatMailtoUrl(
  BUSINESS_INFO.email,
  "Moving Enquiry - Vinayaga Packers & Movers"
);
export const QUICK_WHATSAPP_URL = formatWhatsAppUrl(
  `Hello ${BUSINESS_INFO.name}, I would like to enquire about moving services in Coimbatore.`
);
