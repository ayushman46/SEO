import { buildMetadata } from "@/lib/seo";
import { NightScene } from "@/components/variants/NightScene";
import { VariantPage } from "@/components/variants/VariantPage";

/** Design preview (the illustrated night home), not a public page: noindex and absent from the sitemap. */
export const metadata = buildMetadata({
  title: "Design preview: illustrated night",
  description: "A preview of the noticr home page with the illustrated first screen.",
  path: "/preview/night",
  noindex: true,
});

export default function Page() {
  return <VariantPage variant="night" scene={<NightScene />} />;
}
