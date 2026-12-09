import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function GalleryHero() {
  return (
    <section className="w-full pt-10 sm:pt-14 pb-8 sm:pb-10 bg-white">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal className="max-w-2xl mx-auto">
          <h1 className="text-[2rem] sm:text-[2.6rem] lg:text-[3rem] font-extrabold text-[#30234F] tracking-tight leading-tight">
            Moving Moments.
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#4D5570] leading-relaxed">
            A glimpse into packing, handling and relocation.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
