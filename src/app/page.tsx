import { HomePage as HomePageView } from "@/components/HomePage";
import { buildHomeStructuredData, serializeJsonLd } from "@/lib/seo/structuredData";

export default function Page() {
  const structuredData = buildHomeStructuredData();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <HomePageView />
    </>
  );
}
