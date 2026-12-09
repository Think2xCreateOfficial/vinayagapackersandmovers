"use client";

import { useCallback, useState } from "react";
import { MotionProvider } from "@/components/animations/MotionProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HeroSection } from "@/components/hero/HeroSection";
import { ServiceHighlightBar } from "@/components/services/ServiceHighlightBar";
import { EditorialStatement } from "@/components/showcase/EditorialStatement";
import { MovingVisualShowcase } from "@/components/showcase/MovingVisualShowcase";
import { ServiceGrid } from "@/components/services/ServiceGrid";
import { RequirementCards } from "@/components/services/RequirementCards";
import { ProcessTimeline } from "@/components/process/ProcessTimeline";
import { MovingExperienceGrid } from "@/components/showcase/MovingExperienceGrid";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { SectionErrorBoundary } from "@/components/common/SectionErrorBoundary";
import { MovingQuoteForm } from "@/components/enquiry/MovingQuoteForm";
import { ContactCTA } from "@/components/enquiry/ContactCTA";
import type {
  CategoryId,
  CategoryOption,
  ExperiencePanelItem,
  RequirementCardItem,
  ServiceItem,
} from "@/types";

export function HomePage() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("home-relocation");
  const [preselectedServices, setPreselectedServices] = useState<string[]>([]);
  const [selectionTimestamp, setSelectionTimestamp] = useState(0);

  const scrollToQuoteForm = useCallback(() => {
    const formElement = document.getElementById("get-a-quote") ?? document.getElementById("contact");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleSelectService = useCallback(
    (service: ServiceItem) => {
      setPreselectedServices([service.enquiryValue]);
      setSelectionTimestamp(Date.now());
      scrollToQuoteForm();
    },
    [scrollToQuoteForm]
  );

  const handleEnquireCategory = useCallback(
    (category: CategoryOption) => {
      setActiveCategory(category.id);
      setPreselectedServices([category.defaultService]);
      setSelectionTimestamp(Date.now());
      scrollToQuoteForm();
    },
    [scrollToQuoteForm]
  );

  const handleSelectRequirement = useCallback(
    (card: RequirementCardItem) => {
      setActiveCategory(card.id);
      setPreselectedServices([card.defaultService]);
      setSelectionTimestamp(Date.now());
      scrollToQuoteForm();
    },
    [scrollToQuoteForm]
  );

  const handleSelectFleetOrPacking = useCallback(
    (panel: ExperiencePanelItem) => {
      setPreselectedServices([panel.defaultService]);
      setSelectionTimestamp(Date.now());
      scrollToQuoteForm();
    },
    [scrollToQuoteForm]
  );

  return (
    <MotionProvider>
      <div className="w-full min-h-screen bg-white">
        <SiteHeader />

        <main className="w-full">
          <HeroSection />
          <ServiceHighlightBar onSelectService={handleSelectService} />

          <div className="below-fold-optimize">
            <EditorialStatement />
            <MovingVisualShowcase
              activeCategory={activeCategory}
              onEnquireCategory={handleEnquireCategory}
            />
          </div>

          <div className="below-fold-optimize">
            <ServiceGrid onSelectService={handleSelectService} />
            <RequirementCards onSelectRequirement={handleSelectRequirement} />
          </div>

          <div className="below-fold-optimize">
            <ProcessTimeline />
            {/* Redesigned 2-panel MovingExperienceGrid (Modern Moving Fleet & Quality Packing Materials) */}
            <MovingExperienceGrid onSelectPanel={handleSelectFleetOrPacking} />
          </div>

          <div className="below-fold-optimize">
            <FAQAccordion />
            <TestimonialsSection />
          </div>

          <div className="below-fold-optimize">
            {/* WhyChooseUs immediately BEFORE Contact section */}
            <WhyChooseUs />

            {/* Centered Contact Form with Cityscape Backdrop */}
            <SectionErrorBoundary sectionName="Moving Quote Enquiry Form">
              <MovingQuoteForm
                preselectedServices={preselectedServices}
                selectionTimestamp={selectionTimestamp}
              />
            </SectionErrorBoundary>

            <ContactCTA />
          </div>
        </main>

        <div className="below-fold-optimize">
          <SiteFooter />
        </div>
      </div>
    </MotionProvider>
  );
}
