"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";
import { Phone, RefreshCw } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { logClientError } from "@/lib/error-handling/logger";
import { PRIMARY_CALL_URL } from "@/utils/contact";

interface SectionErrorBoundaryProps {
  children: ReactNode;
  sectionName: string;
}

interface SectionErrorBoundaryState {
  hasError: boolean;
  userMessage: string;
}

export class SectionErrorBoundary extends Component<
  SectionErrorBoundaryProps,
  SectionErrorBoundaryState
> {
  state: SectionErrorBoundaryState = {
    hasError: false,
    userMessage: "Something went wrong. Please refresh the page or contact our team for assistance.",
  };

  static getDerivedStateFromError(): Partial<SectionErrorBoundaryState> {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    const result = logClientError({
      category: "RENDER_ERROR",
      error,
      context: {
        section: this.props.sectionName,
        componentStackLength: info.componentStack?.length ?? 0,
      },
    });
    this.setState({ userMessage: result.userMessage });
  }

  private handleReset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <section className="w-full py-10 px-4">
        <div className="mx-auto max-w-xl rounded-2xl border border-[#DCE7EF] bg-[#FAFBFD] p-6 text-center shadow-sm">
          <h2 className="text-lg font-extrabold text-[#30234F]">
            Unable to load {this.props.sectionName}
          </h2>
          <p className="mt-2 text-sm text-[#4D5570]">{this.state.userMessage}</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={this.handleReset}
              className="inline-flex items-center gap-2 rounded-full bg-[#A92C68] px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#8E2256] transition-colors min-h-[44px]"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              <span>Try Again</span>
            </button>
            <a
              href={PRIMARY_CALL_URL}
              className="inline-flex items-center gap-2 rounded-full bg-[#246B79] px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#1B535E] transition-colors min-h-[44px]"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call {BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>
      </section>
    );
  }
}
