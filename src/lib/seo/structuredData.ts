import { BUSINESS_INFO } from "@/data/business";
import { FAQ_ITEMS } from "@/data/faqs";
import { SEO_CONFIG } from "@/data/seo";
import { SERVICES_DATA } from "@/data/services";

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function getBaseUrl(): string {
  return SEO_CONFIG.siteUrl.replace(/\/$/, "");
}

export function buildHomeStructuredData() {
  const baseUrl = getBaseUrl();
  const orgId = `${baseUrl}/#organization`;
  const websiteId = `${baseUrl}/#website`;
  const webpageId = `${baseUrl}/#webpage`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MovingCompany", "LocalBusiness", "Organization"],
        "@id": orgId,
        name: BUSINESS_INFO.name,
        url: `${baseUrl}/`,
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}/images/brand/vinayaga-logo.svg`,
        },
        image: `${baseUrl}${SEO_CONFIG.ogImage}`,
        telephone: [BUSINESS_INFO.phone, BUSINESS_INFO.alternatePhone],
        email: BUSINESS_INFO.email,
        founder: {
          "@type": "Person",
          name: BUSINESS_INFO.owner,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Maniam Vellapper Street, K.K. Pudur, Saibaba Colony",
          addressLocality: BUSINESS_INFO.city,
          addressRegion: BUSINESS_INFO.state,
          postalCode: BUSINESS_INFO.postalCode,
          addressCountry: BUSINESS_INFO.country,
        },
        areaServed: [
          {
            "@type": "City",
            name: BUSINESS_INFO.city,
          },
          {
            "@type": "State",
            name: BUSINESS_INFO.state,
          },
          {
            "@type": "Country",
            name: "India",
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Packing and Moving Services",
          itemListElement: SERVICES_DATA.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.description,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${baseUrl}/`,
        name: BUSINESS_INFO.name,
        inLanguage: "en-IN",
        publisher: {
          "@id": orgId,
        },
      },
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: `${baseUrl}/`,
        name: SEO_CONFIG.title,
        description: SEO_CONFIG.description,
        isPartOf: { "@id": websiteId },
        about: { "@id": orgId },
        inLanguage: "en-IN",
        breadcrumb: {
          "@id": `${baseUrl}/#breadcrumb`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${baseUrl}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${baseUrl}/`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export function buildRouteStructuredData(options: {
  path: "/about" | "/gallery";
  name: string;
  description: string;
  breadcrumbLabel: string;
}) {
  const baseUrl = getBaseUrl();
  const pageUrl = `${baseUrl}${options.path}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: options.name,
        description: options.description,
        isPartOf: { "@id": `${baseUrl}/#website` },
        about: { "@id": `${baseUrl}/#organization` },
        inLanguage: "en-IN",
        breadcrumb: {
          "@id": `${pageUrl}#breadcrumb`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${baseUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: options.breadcrumbLabel,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}
