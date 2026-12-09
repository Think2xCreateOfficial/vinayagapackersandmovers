"use client";

import { useRef, useState } from "react";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { useSectionReveal } from "@/animations/useSectionReveal";
import { FAQ_ITEMS } from "@/data/faqs";

export function FAQAccordion() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal({ scopeRef: sectionRef, stagger: 0.06 });

  const [openIds, setOpenIds] = useState<string[]>([FAQ_ITEMS[0].id]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded = openIds.length === FAQ_ITEMS.length;

  const handleToggleAll = () => {
    setOpenIds(allExpanded ? [] : FAQ_ITEMS.map((item) => item.id));
  };

  return (
    <section id="faq" ref={sectionRef} className="w-full py-10 sm:py-12">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div data-reveal className="lg:col-span-4">
          <h2 className="text-[1.6rem] sm:text-[2rem] font-extrabold leading-[1.18] text-[#17164B]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] text-[#4D5570] leading-relaxed">
            Find quick answers to common moving questions.
          </p>
          <button
            type="button"
            onClick={handleToggleAll}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#C20B68] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#A30856] transition-colors min-h-[44px]"
          >
            <span>{allExpanded ? "Collapse All FAQs" : "View All FAQs"}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="lg:col-span-8 space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isExpanded = openIds.includes(item.id);
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div
                key={item.id}
                data-reveal
                className="rounded-[14px] bg-white border border-[#E4EDF4] shadow-[0_4px_14px_rgba(23,22,75,0.04)] overflow-hidden"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-[15px] font-bold text-[#17164B] hover:text-[#C20B68] transition-colors min-h-[52px]"
                  >
                    <span>{item.question}</span>
                    {isExpanded ? (
                      <Minus className="w-4 h-4 text-[#C20B68] shrink-0" aria-hidden="true" />
                    ) : (
                      <Plus className="w-4 h-4 text-[#17164B] shrink-0" aria-hidden="true" />
                    )}
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isExpanded}
                  className="px-5 pb-4 text-sm text-[#4D5570] leading-relaxed border-t border-[#F2F7FB] pt-3"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
