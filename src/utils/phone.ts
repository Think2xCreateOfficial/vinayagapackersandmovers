export interface PhoneValidationResult {
  isValid: boolean;
  normalized: string;
  error?: string;
}

/**
 * Normalizes and validates common Indian mobile / contact phone formats
 * such as `8870213538`, `088702 13538`, `+91 88702-13538`, `918870213538`.
 */
export function normalizeIndianPhone(rawInput: string): PhoneValidationResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { isValid: false, normalized: "", error: "Please enter your phone number." };
  }

  // Strip spaces, hyphens, parentheses, dots
  const stripped = trimmed.replace(/[\s\-().]/g, "");

  // Reject unexpected characters
  if (!/^\+?\d+$/.test(stripped)) {
    return {
      isValid: false,
      normalized: "",
      error: "Phone number should contain only digits and optional +91 prefix.",
    };
  }

  let digits = stripped.replace(/^\+/, "");

  if (digits.startsWith("91") && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.startsWith("0") && digits.length === 11) {
    digits = digits.slice(1);
  }

  if (!/^[6-9]\d{9}$/.test(digits)) {
    return {
      isValid: false,
      normalized: "",
      error: "Please enter a valid 10-digit Indian mobile number.",
    };
  }

  return {
    isValid: true,
    normalized: `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`,
  };
}
