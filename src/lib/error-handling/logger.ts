export type ErrorCategory =
  | "RENDER_ERROR"
  | "GLOBAL_ERROR"
  | "FORM_SUBMISSION"
  | "IMAGE_LOAD"
  | "NETWORK_ERROR"
  | "UNKNOWN";

export interface DiagnosticLogInput {
  category: ErrorCategory;
  error: unknown;
  route?: string;
  context?: Record<string, string | number | boolean | undefined>;
}

export interface SafeErrorResult {
  correlationId: string;
  userMessage: string;
}

const CUSTOMER_ERROR_MESSAGES: Record<ErrorCategory, string> = {
  RENDER_ERROR:
    "Something went wrong. Please refresh the page or contact our team for assistance.",
  GLOBAL_ERROR:
    "Our service is temporarily unavailable. Please try again shortly.",
  FORM_SUBMISSION:
    "We couldn't submit your enquiry right now. Please try again or contact our team directly.",
  IMAGE_LOAD:
    "This preview could not be loaded. Please try refreshing the page.",
  NETWORK_ERROR:
    "Your connection seems unstable. Please check your internet connection and try again.",
  UNKNOWN:
    "Something went wrong. Please refresh the page or contact our team for assistance.",
};

const SENSITIVE_KEY_PATTERN = /(token|secret|password|auth|key|phone|email|mobile)/i;
const SENSITIVE_INLINE_PATTERN =
  /((?:token|secret|password|apikey|api_key|authorization|bearer)\s*[=:]\s*)([^\s,;]+)/gi;

function sanitizeErrorText(text: string): string {
  return text.replace(SENSITIVE_INLINE_PATTERN, "$1[REDACTED]");
}

function createCorrelationId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID().slice(0, 8).toUpperCase();
  }
  return Math.random().toString(36).slice(2, 10).toUpperCase();
}

function sanitizeDiagnosticContext(
  context?: Record<string, string | number | boolean | undefined>
): Record<string, string | number | boolean> | undefined {
  if (!context) return undefined;

  const cleaned: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(context)) {
    if (value === undefined) continue;
    cleaned[key] = SENSITIVE_KEY_PATTERN.test(key) ? "[REDACTED]" : value;
  }
  return cleaned;
}

export function logClientError({
  category,
  error,
  route,
  context,
}: DiagnosticLogInput): SafeErrorResult {
  const correlationId = createCorrelationId();
  const resolvedRoute =
    route ?? (typeof window !== "undefined" ? window.location.pathname : "server");

  const internalRecord = {
    correlationId,
    category,
    route: resolvedRoute,
    timestamp: new Date().toISOString(),
    message: sanitizeErrorText(
      error instanceof Error ? error.message : String(error ?? "Unknown error")
    ),
    stack:
      process.env.NODE_ENV !== "production" && error instanceof Error && error.stack
        ? sanitizeErrorText(error.stack)
        : undefined,
    context: sanitizeDiagnosticContext(context),
  };

  if (process.env.NODE_ENV !== "production") {
    console.error("[VinayagaDiagnostic]", internalRecord);
  }

  return {
    correlationId,
    userMessage: CUSTOMER_ERROR_MESSAGES[category],
  };
}
