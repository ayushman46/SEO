import { buildMetadata } from "@/lib/seo";
import { BlueScene } from "@/components/variants/BlueScene";
import { VariantPage } from "@/components/variants/VariantPage";

/** Design preview, not a public page: noindex and absent from the sitemap. */
export const metadata = buildMetadata({
  title: "Design preview: blue",
  description: "A preview of the noticr home page in an alternative look.",
  path: "/preview/blue",
  noindex: true,
});

export default function Page() {
  return <VariantPage variant="blue" scene={<BlueScene />} />;
}
