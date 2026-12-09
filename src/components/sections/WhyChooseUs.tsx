"use client";

import { useEffect, useRef } from "react";
import {
  Armchair,
  Award,
  Clock,
  FileCheck2,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { ANIMATION_CONFIG } from "@/components/animations/animationConfig";
import { WHY_CHOOSE_US_ITEMS } from "@/data/whyChooseUs";
import type { WhyChooseUsIconId } from "@/types";

function TrustIcon({ id }: { id: WhyChooseUsIconId }) {
  const className = "w-7 h-7 sm:w-8 sm:h-8 text-[#17164B] stroke-[1.75]";
  switch (id) {
    case "experienced":
      return <Award className={className} aria-hidden="true" />;
    case "handling":
      return <Armchair className={className} aria-hidden="true" />;
    case "fixed-quote":
      return <FileCheck2 className={className} aria-hidden="true" />;
    case "insured":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "on-time":
      return <Clock className={className} aria-hidden="true" />;
    case "clean-trucks":
      return <Sparkles className={className} aria-hidden="true" />;
    case "local-team":
      return <Users className={className} aria-hidden="true" />;
  }
}

export function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);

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
          const heading = scope.querySelector<HTMLElement>("[data-wcu-heading]");
          heading?.animate?.(
            [
              { opacity: 0.2, transform: "translate3d(0, 18px, 0)" },
              { opacity: 1, transform: "translate3d(0, 0, 0)" },
            ],
            { duration: 500, easing: ease, fill: "backwards" }
          );

          const underline = scope.querySelector<HTMLElement>("[data-wcu-underline]");
          underline?.animate?.(
            [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
            { duration: 450, delay: 120, easing: ease, fill: "backwards" }
          );

          const items = Array.from(scope.querySelectorAll<HTMLElement>("[data-wcu-item]"));
          items.forEach((item, index) => {
            item.animate?.(
              [
                { opacity: 0.2, transform: "translate3d(0, 16px, 0)" },
                { opacity: 1, transform: "translate3d(0, 0, 0)" },
              ],
              {
                duration: 450,
                delay: 180 + index * Math.round(ANIMATION_CONFIG.stagger.trust * 1000),
                easing: ease,
                fill: "backwards",
              }
            );
          });
          break;
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 }
    );

    observer.observe(scope);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="why-choose-us"
      ref={sectionRef}
      aria-labelledby="why-choose-us-heading"
      className="w-full py-12 sm:py-14 bg-white border-t border-[#F0F5FA]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2
            id="why-choose-us-heading"
            data-wcu-heading
            className="text-[1.6rem] sm:text-[2rem] font-extrabold text-[#17164B] tracking-tight"
          >
            Why Customers Choose Us
          </h2>
          <div
            data-wcu-underline
            aria-hidden="true"
            className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#C20B68]"
          />
        </div>

        <ul className="mt-9 grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-7 items-start">
          {WHY_CHOOSE_US_ITEMS.map((item) => (
            <li
              key={item.id}
              data-wcu-item
              className="group flex flex-col items-center text-center px-1"
            >
              <div className="w-14 h-14 rounded-2xl  flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5">
                <div className="relative flex items-center justify-center">
                  <TrustIcon id={item.id} />
                  <span
                    aria-hidden="true"
                    className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#C20B68]"
                  />
                </div>
              </div>
              <span className="mt-3 text-xs sm:text-[13px] font-bold text-[#17164B] leading-snug max-w-[130px]">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
