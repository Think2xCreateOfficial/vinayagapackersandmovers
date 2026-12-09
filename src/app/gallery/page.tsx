import type { Metadata } from "next";
import { MotionProvider } from "@/components/animations/MotionProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SectionErrorBoundary } from "@/components/common/SectionErrorBoundary";
import { GalleryHero } from "@/components/gallery/GalleryHero";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { ContactCTA } from "@/components/enquiry/ContactCTA";
import { BUSINESS_INFO } from "@/data/business";
import { SEO_CONFIG } from "@/data/seo";
import { buildRouteStructuredData, serializeJsonLd } from "@/lib/seo/structuredData";

export const metadata: Metadata = {
  title: SEO_CONFIG.routes.gallery.title,
  description: SEO_CONFIG.routes.gallery.description,
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: SEO_CONFIG.routes.gallery.title,
    description: SEO_CONFIG.routes.gallery.description,
    url: "/gallery",
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS_INFO.name,
    images: [
      {
        url: SEO_CONFIG.ogImage,
        width: SEO_CONFIG.ogImageWidth,
        height: SEO_CONFIG.ogImageHeight,
        type: "image/webp",
        alt: `${BUSINESS_INFO.name} — Moving Services Gallery in Coimbatore`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_CONFIG.routes.gallery.title,
    description: SEO_CONFIG.routes.gallery.description,
    images: [SEO_CONFIG.ogImage],
  },
};

export default function GalleryPage() {
  const structuredData = buildRouteStructuredData({
    path: "/gallery",
    name: SEO_CONFIG.routes.gallery.title,
    description: SEO_CONFIG.routes.gallery.description,
    breadcrumbLabel: "Gallery",
  });

  return (
    <MotionProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <div className="w-full min-h-screen bg-white">
        <SiteHeader />
        <main className="w-full">
          <GalleryHero />
          <SectionErrorBoundary sectionName="Moving Services Gallery">
            <GalleryGrid />
          </SectionErrorBoundary>
          <ContactCTA />
        </main>
        <SiteFooter />
      </div>
    </MotionProvider>
  );
}
