import { TRAVEL_PATH, travelFaq, travelPage, travelService } from "@/content/travel";
import { buildMetadata, faqLd, innerPageLd, serviceLd, type JsonLdNode } from "@/lib/seo";

/** Metadata for /for-travel: canonical, Open Graph and Twitter via the shared builder. */
export const travelMetadata = buildMetadata({
  title: travelPage.metaTitle,
  description: travelPage.metaDescription,
  path: TRAVEL_PATH,
});

/** WebPage + BreadcrumbList, the Travel visibility starter as a Service, and the FAQ. */
export function travelJsonLd(): JsonLdNode[] {
  return [
    ...innerPageLd({
      name: "For travel businesses",
      description: travelPage.metaDescription,
      path: TRAVEL_PATH,
    }),
    serviceLd(travelService),
    faqLd(travelFaq),
  ];
}
