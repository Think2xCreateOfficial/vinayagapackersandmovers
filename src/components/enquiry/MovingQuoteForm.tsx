"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ExternalLink, Loader2 } from "lucide-react";
import { ANIMATION_CONFIG } from "@/components/animations/animationConfig";
import { CityscapeBackdrop } from "@/components/enquiry/CityscapeBackdrop";
import { SERVICES_DATA } from "@/data/services";
import { logClientError } from "@/lib/error-handling/logger";
import {
  buildQuoteWhatsAppUrl,
  getTodayLocalIsoDate,
  validateQuoteForm,
} from "@/utils/quoteForm";
import type { QuoteFormErrors, QuoteFormValues } from "@/types";

interface MovingQuoteFormProps {
  preselectedServices: string[];
  selectionTimestamp: number;
}

export function MovingQuoteForm({
  preselectedServices,
  selectionTimestamp,
}: MovingQuoteFormProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const submitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const formTitleId = useId();

  const INITIAL_VALUES: QuoteFormValues = {
    name: "",
    contactNumber: "",
    serviceType: "",
    movingFrom: "",
    movingTo: "",
    movingDate: "",
    additionalDetails: "",
  };

  const [values, setValues] = useState<QuoteFormValues>(INITIAL_VALUES);

  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [handoffUrl, setHandoffUrl] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [hasErrorStatus, setHasErrorStatus] = useState(false);

  const todayIso = getTodayLocalIsoDate();

  useEffect(() => {
    return () => {
      if (submitTimerRef.current) {
        clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  // Preselect service ONLY if explicitly navigated with ?service=... query param
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get("service");
    if (
      serviceParam &&
      SERVICES_DATA.some((service) => service.enquiryValue === serviceParam)
    ) {
      setValues((prev) => ({ ...prev, serviceType: serviceParam }));
      setErrors((prev) => ({ ...prev, serviceType: undefined }));
    }
  }, []);

  // Preselect service when user explicitly clicks a service / fleet / packing card on Home
  useEffect(() => {
    if (selectionTimestamp === 0 || preselectedServices.length === 0) return;

    setValues((prev) => ({
      ...prev,
      serviceType: preselectedServices[0],
    }));
    setErrors((prev) => ({ ...prev, serviceType: undefined }));
  }, [preselectedServices, selectionTimestamp]);

  useEffect(() => {
    const scope = sectionRef.current;
    if (!scope || typeof window === "undefined") return;

    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.disconnect();

          const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
          const card = scope.querySelector<HTMLElement>("[data-contact-card]");
          card?.animate?.(
            [
              { opacity: 0.25, transform: "translate3d(0, 22px, 0)" },
              { opacity: 1, transform: "translate3d(0, 0, 0)" },
            ],
            { duration: 600, easing: ease, fill: "backwards" }
          );

          const fields = Array.from(scope.querySelectorAll<HTMLElement>("[data-contact-field]"));
          fields.forEach((field, idx) => {
            field.animate?.(
              [
                { opacity: 0.35, transform: "translate3d(0, 12px, 0)" },
                { opacity: 1, transform: "translate3d(0, 0, 0)" },
              ],
              {
                duration: 420,
                delay: 100 + idx * Math.round(ANIMATION_CONFIG.stagger.form * 1000),
                easing: ease,
                fill: "backwards",
              }
            );
          });
          break;
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.01 }
    );

    observer.observe(scope);
    return () => observer.disconnect();
  }, []);

  const updateField = <K extends keyof QuoteFormValues>(
    field: K,
    value: QuoteFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const resetFormToDefault = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validation = validateQuoteForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setStatusMessage("Please fix the highlighted fields before continuing.");
      setHasErrorStatus(true);
      setHandoffUrl(null);
      return;
    }

    setIsSubmitting(true);
    setErrors({});
    setHasErrorStatus(false);

    try {
      const whatsappUrl = buildQuoteWhatsAppUrl(values, validation.normalizedPhone);
      setHandoffUrl(whatsappUrl);

      const popup = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      if (popup) {
        // Confirmed external WhatsApp handoff window opened: reset form for next enquiry
        resetFormToDefault();
        setStatusMessage(
          "Your enquiry message has been prepared and opened in WhatsApp. Please review it and press Send there."
        );
      } else {
        // Preserve customer values when popup is blocked so they can retry or open fallback link
        setStatusMessage(
          "Your enquiry message is ready for WhatsApp, but your browser blocked the popup. Use the Open WhatsApp button below to press Send."
        );
      }
    } catch (error) {
      const safeError = logClientError({
        category: "FORM_SUBMISSION",
        error,
      });
      setHasErrorStatus(true);
      setStatusMessage(safeError.userMessage);
    } finally {
      submitTimerRef.current = setTimeout(() => {
        setIsSubmitting(false);
      }, 450);
    }
  };

  const inputBaseClass =
    "w-full rounded-xl border border-[#D4E2EE] bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#30234F] placeholder:text-[#7D89A3] focus:bg-white focus:border-[#246B79] focus:outline-none transition-colors";

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby={formTitleId}
      className="relative w-full py-14 sm:py-20 bg-white overflow-hidden"
    >
      {/* Light-blue pastel cityscape surrounding both left and right sides */}
      <CityscapeBackdrop />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-9">
          <h2
            id={formTitleId}
            className="text-[1.75rem] sm:text-[2.35rem] font-extrabold text-[#30234F] tracking-tight leading-tight"
          >
            Let&apos;s Plan Your Move.
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#4D5570] leading-relaxed">
            Tell us where you&apos;re moving from and where you&apos;re heading. Our team will
            help you plan a smooth relocation.
          </p>
        </div>

        {/* Centered Form Card keeping cityscape clearly visible on both left & right sides */}
        <div
          id="get-a-quote"
          data-contact-card
          className="mx-auto max-w-[700px] rounded-2xl bg-white/95 border border-[#DCE7EF] p-5 sm:p-7 shadow-[0_18px_48px_rgba(48,35,79,0.09)]"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* 1. Full Name */}
              <div data-contact-field>
                <label
                  htmlFor="quote-name"
                  className="block text-xs font-bold text-[#30234F] mb-1.5"
                >
                  Full Name <span className="text-[#A92C68]">*</span>
                </label>
                <input
                  id="quote-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="Enter your full name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "quote-name-error" : undefined}
                  className={`${inputBaseClass} ${errors.name ? "border-[#B91C1C]" : ""}`}
                />
                {errors.name && (
                  <p id="quote-name-error" className="mt-1 text-xs font-medium text-[#B91C1C]">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* 2. Phone Number */}
              <div data-contact-field>
                <label
                  htmlFor="quote-phone"
                  className="block text-xs font-bold text-[#30234F] mb-1.5"
                >
                  Phone Number <span className="text-[#A92C68]">*</span>
                </label>
                <input
                  id="quote-phone"
                  name="contactNumber"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={values.contactNumber}
                  onChange={(e) => updateField("contactNumber", e.target.value)}
                  placeholder="+91 98765 43210"
                  aria-invalid={Boolean(errors.contactNumber)}
                  aria-describedby={errors.contactNumber ? "quote-phone-error" : undefined}
                  className={`${inputBaseClass} ${errors.contactNumber ? "border-[#B91C1C]" : ""}`}
                />
                {errors.contactNumber && (
                  <p id="quote-phone-error" className="mt-1 text-xs font-medium text-[#B91C1C]">
                    {errors.contactNumber}
                  </p>
                )}
              </div>

              {/* 3. Service Type (Mandatory Dropdown) */}
              <div data-contact-field className="sm:col-span-2">
                <label
                  htmlFor="quote-service-type"
                  className="block text-xs font-bold text-[#30234F] mb-1.5"
                >
                  Service Type <span className="text-[#A92C68]">*</span>
                </label>
                <select
                  id="quote-service-type"
                  name="serviceType"
                  required
                  value={values.serviceType}
                  onChange={(e) => updateField("serviceType", e.target.value)}
                  aria-invalid={Boolean(errors.serviceType)}
                  aria-describedby={errors.serviceType ? "quote-service-error" : undefined}
                  className={`${inputBaseClass} ${errors.serviceType ? "border-[#B91C1C]" : ""}`}
                >
                  <option value="">Select Your Moving Service</option>
                  {SERVICES_DATA.map((service) => (
                    <option key={service.id} value={service.enquiryValue}>
                      {service.title}
                    </option>
                  ))}
                </select>
                {errors.serviceType && (
                  <p id="quote-service-error" className="mt-1 text-xs font-medium text-[#B91C1C]">
                    {errors.serviceType}
                  </p>
                )}
              </div>

              {/* 4. Moving From */}
              <div data-contact-field>
                <label
                  htmlFor="quote-from"
                  className="block text-xs font-bold text-[#30234F] mb-1.5"
                >
                  Moving From <span className="text-[#A92C68]">*</span>
                </label>
                <input
                  id="quote-from"
                  name="movingFrom"
                  type="text"
                  required
                  value={values.movingFrom}
                  onChange={(e) => updateField("movingFrom", e.target.value)}
                  placeholder="Current area / city"
                  aria-invalid={Boolean(errors.movingFrom)}
                  aria-describedby={errors.movingFrom ? "quote-from-error" : undefined}
                  className={`${inputBaseClass} ${errors.movingFrom ? "border-[#B91C1C]" : ""}`}
                />
                {errors.movingFrom && (
                  <p id="quote-from-error" className="mt-1 text-xs font-medium text-[#B91C1C]">
                    {errors.movingFrom}
                  </p>
                )}
              </div>

              {/* 5. Moving To */}
              <div data-contact-field>
                <label
                  htmlFor="quote-to"
                  className="block text-xs font-bold text-[#30234F] mb-1.5"
                >
                  Moving To <span className="text-[#A92C68]">*</span>
                </label>
                <input
                  id="quote-to"
                  name="movingTo"
                  type="text"
                  required
                  value={values.movingTo}
                  onChange={(e) => updateField("movingTo", e.target.value)}
                  placeholder="Destination area / city"
                  aria-invalid={Boolean(errors.movingTo)}
                  aria-describedby={errors.movingTo ? "quote-to-error" : undefined}
                  className={`${inputBaseClass} ${errors.movingTo ? "border-[#B91C1C]" : ""}`}
                />
                {errors.movingTo && (
                  <p id="quote-to-error" className="mt-1 text-xs font-medium text-[#B91C1C]">
                    {errors.movingTo}
                  </p>
                )}
              </div>

              {/* 6. Preferred Moving Date */}
              <div data-contact-field className="sm:col-span-2">
                <label
                  htmlFor="quote-date"
                  className="block text-xs font-bold text-[#30234F] mb-1.5"
                >
                  Preferred Moving Date <span className="text-[#A92C68]">*</span>
                </label>
                <input
                  id="quote-date"
                  name="movingDate"
                  type="date"
                  required
                  min={todayIso}
                  value={values.movingDate}
                  onChange={(e) => updateField("movingDate", e.target.value)}
                  aria-invalid={Boolean(errors.movingDate)}
                  aria-describedby={errors.movingDate ? "quote-date-error" : undefined}
                  className={`${inputBaseClass} ${errors.movingDate ? "border-[#B91C1C]" : ""}`}
                />
                {errors.movingDate && (
                  <p id="quote-date-error" className="mt-1 text-xs font-medium text-[#B91C1C]">
                    {errors.movingDate}
                  </p>
                )}
              </div>

              {/* 7. Additional Details */}
              <div data-contact-field className="sm:col-span-2">
                <label
                  htmlFor="quote-details"
                  className="block text-xs font-bold text-[#30234F] mb-1.5"
                >
                  Additional Details
                </label>
                <textarea
                  id="quote-details"
                  name="additionalDetails"
                  rows={3}
                  maxLength={600}
                  value={values.additionalDetails}
                  onChange={(e) => updateField("additionalDetails", e.target.value)}
                  placeholder="Describe furniture, property size, office equipment, vehicle, or special moving requirements..."
                  aria-invalid={Boolean(errors.additionalDetails)}
                  aria-describedby={errors.additionalDetails ? "quote-details-error" : undefined}
                  className={`${inputBaseClass} resize-y`}
                />
                {errors.additionalDetails && (
                  <p id="quote-details-error" className="mt-1 text-xs font-medium text-[#B91C1C]">
                    {errors.additionalDetails}
                  </p>
                )}
              </div>
            </div>

            <div className="pt-2 flex justify-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#A92C68] px-8 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#8E2256] hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 transition-all min-h-[46px]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Preparing WhatsApp...</span>
                  </>
                ) : (
                  <>
                    <span>Get a Quote</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>

            {/* Accessible Submission Status / WhatsApp Fallback */}
            {statusMessage && (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-xl border px-4 py-3 text-xs sm:text-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                  hasErrorStatus
                    ? "bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]"
                    : "bg-[#EAF3F7] border-[#246B79]/40 text-[#30234F]"
                }`}
              >
                <p className="font-medium">{statusMessage}</p>
                {handoffUrl && (
                  <a
                    href={handoffUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#246B79] px-4 py-2 text-xs font-bold text-white hover:bg-[#1C5460] shrink-0"
                  >
                    <span>Open WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
