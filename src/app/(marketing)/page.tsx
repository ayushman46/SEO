import { home } from "@/content/home";
import { JsonLd, faqLd, pageMetadata } from "@/lib/seo";
import { NightHome } from "@/components/home/NightHome";
import { LastUpdated } from "@/components/pages/LastUpdated";

export const metadata = pageMetadata.home;

/**
 * The home: headline, audit field and the illustration, then engines, what the
 * audit checks, a sample report, local businesses, pricing, FAQ and a closing
 * audit field.
 */
export default function HomePage() {
  return (
    <>
      {/* Organization + WebSite JSON-LD come from the root layout. */}
      <JsonLd data={faqLd(home.faq)} />
      <NightHome />
      <LastUpdated />
    </>
  );
}
