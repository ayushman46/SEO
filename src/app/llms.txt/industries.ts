import { TRAVEL_PATH, travelPage } from "@/content/travel";
import { absoluteUrl } from "@/lib/seo/metadata";
import { buildLlmsTxt } from "@/lib/seo/llms";

/** "## For your business": landing pages for one kind of business, inserted before "## Optional". */
export function industryLinks(): string[] {
  return [
    "## For your business",
    "",
    `- [For travel businesses](${absoluteUrl(TRAVEL_PATH)}): ${travelPage.metaDescription}`,
    "",
  ];
}

/** buildLlmsTxt() plus the industry pages. */
export function llmsTxtWithIndustries(): string {
  const base = buildLlmsTxt();
  const at = base.indexOf("## Optional");
  const extra = industryLinks().join("\n");
  return at === -1 ? `${base}\n${extra}` : `${base.slice(0, at)}${extra}\n${base.slice(at)}`;
}
