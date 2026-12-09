import type { Metadata } from "next";
import { MotionProvider } from "@/components/animations/MotionProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { AboutHero } from "@/components/about/AboutHero";
import { CompanyStory } from "@/components/about/CompanyStory";
import { MovingCapabilities } from "@/components/about/MovingCapabilities";
import { OurApproach } from "@/components/about/OurApproach";
import { BusinessIdentity } from "@/components/about/BusinessIdentity";
import { ContactCTA } from "@/components/enquiry/ContactCTA";
import { BUSINESS_INFO } from "@/data/business";
import { SEO_CONFIG } from "@/data/seo";
import { buildRouteStructuredData, serializeJsonLd } from "@/lib/seo/structuredData";

export const metadata: Metadata = {
  title: SEO_CONFIG.routes.about.title,
  description: SEO_CONFIG.routes.about.description,
  alternates: { canonical: "/about" },
  openGraph: {
    title: SEO_CONFIG.routes.about.title,
    description: SEO_CONFIG.routes.about.description,
    url: "/about",
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS_INFO.name,
    images: [
      {
        url: SEO_CONFIG.ogImage,
        width: SEO_CONFIG.ogImageWidth,
        height: SEO_CONFIG.ogImageHeight,
        type: "image/webp",
        alt: `${BUSINESS_INFO.name} — About Us`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_CONFIG.routes.about.title,
    description: SEO_CONFIG.routes.about.description,
    images: [SEO_CONFIG.ogImage],
  },
};

export default function AboutPage() {
  const structuredData = buildRouteStructuredData({
    path: "/about",
    name: SEO_CONFIG.routes.about.title,
    description: SEO_CONFIG.routes.about.description,
    breadcrumbLabel: "About Us",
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
          <AboutHero />
          <CompanyStory />
          <MovingCapabilities />
          <OurApproach />
          <BusinessIdentity />
          <ContactCTA />
        </main>
        <SiteFooter />
      </div>
    </MotionProvider>
  );
}
