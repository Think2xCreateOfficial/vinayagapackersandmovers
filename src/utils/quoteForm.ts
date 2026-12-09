import { BUSINESS_INFO } from "@/data/business";
import { SERVICES_DATA } from "@/data/services";
import { formatWhatsAppUrl } from "@/utils/contact";
import { normalizeIndianPhone } from "@/utils/phone";
import type { QuoteFormErrors, QuoteFormValues } from "@/types";

const VALID_SERVICE_VALUES = new Set(SERVICES_DATA.map((service) => service.enquiryValue));

const CONTROL_CHARS_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export function sanitizeQuoteInput(rawValue: string): string {
  return rawValue.replace(CONTROL_CHARS_REGEX, "").trim();
}

export function getTodayLocalIsoDate(referenceDate = new Date()): string {
  const year = referenceDate.getFullYear();
  const month = String(referenceDate.getMonth() + 1).padStart(2, "0");
  const day = String(referenceDate.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function isPastDate(dateString: string, referenceDate = new Date()): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    return true;
  }
  return dateString < getTodayLocalIsoDate(referenceDate);
}

export function validateQuoteForm(
  values: QuoteFormValues,
  referenceDate = new Date()
): { isValid: boolean; errors: QuoteFormErrors; normalizedPhone: string } {
  const errors: QuoteFormErrors = {};

  const name = values.name.trim();
  if (!name) {
    errors.name = "Please enter your full name.";
  } else if (name.length < 2 || name.length > 80) {
    errors.name = "Name must be between 2 and 80 characters.";
  }

  const phoneResult = normalizeIndianPhone(values.contactNumber);
  if (!phoneResult.isValid) {
    errors.contactNumber = phoneResult.error;
  }

  if (!values.serviceType || !VALID_SERVICE_VALUES.has(values.serviceType)) {
    errors.serviceType = "Please select your moving service.";
  }

  const movingFrom = values.movingFrom.trim();
  if (!movingFrom) {
    errors.movingFrom = "Please enter your moving origin.";
  } else if (movingFrom.length > 150) {
    errors.movingFrom = "Origin location is too long (max 150 characters).";
  }

  const movingTo = values.movingTo.trim();
  if (!movingTo) {
    errors.movingTo = "Please enter your destination.";
  } else if (movingTo.length > 150) {
    errors.movingTo = "Destination is too long (max 150 characters).";
  }

  if (!values.movingDate) {
    errors.movingDate = "Please select a preferred moving date.";
  } else if (isPastDate(values.movingDate, referenceDate)) {
    errors.movingDate = "Moving date cannot be in the past.";
  }

  if (values.additionalDetails.trim().length > 600) {
    errors.additionalDetails = "Additional details must be under 600 characters.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    normalizedPhone: phoneResult.normalized,
  };
}

export function buildQuoteWhatsAppMessage(
  values: QuoteFormValues,
  normalizedPhone: string
): string {
  const details = sanitizeQuoteInput(values.additionalDetails) || "None specified";

  return [
    `Hello ${BUSINESS_INFO.name},`,
    "",
    "I would like to enquire about your moving services.",
    "",
    `Name: ${sanitizeQuoteInput(values.name)}`,
    `Phone: ${sanitizeQuoteInput(normalizedPhone || values.contactNumber)}`,
    `Service Required: ${sanitizeQuoteInput(values.serviceType)}`,
    `Moving From: ${sanitizeQuoteInput(values.movingFrom)}`,
    `Moving To: ${sanitizeQuoteInput(values.movingTo)}`,
    `Preferred Date: ${sanitizeQuoteInput(values.movingDate)}`,
    `Additional Details: ${details}`,
    "",
    "Please contact me regarding my moving requirements.",
  ].join("\n");
}

export function buildQuoteWhatsAppUrl(
  values: QuoteFormValues,
  normalizedPhone: string
): string {
  const message = buildQuoteWhatsAppMessage(values, normalizedPhone);
  return formatWhatsAppUrl(message);
}
