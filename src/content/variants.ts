/**
 * Hero copy for the home page (night) and for the blue design preview (/preview/blue,
 * noindex and outside the sitemap).
 */
export interface VariantCopy {
  pill: { tag: string; label: string; href: string };
  /** The H1, one string per line. */
  titleLines: [string, string];
  /** A word set in italic where it appears. Optional. */
  emphasis?: string;
  subtitle: string;
}

export const variants = {
  night: {
    pill: { tag: "New", label: "Local AI visibility setup", href: "/services#local-ai-setup" },
    titleLines: ["Be seen by people and by", "the machines they ask."],
    emphasis: "seen",
    subtitle:
      "A free audit shows what stops search engines and AI assistants from reading your site. Then we fix it at a fixed price.",
  },
  blue: {
    pill: { tag: "Free", label: "Audit your site in about a minute", href: "/audit" },
    titleLines: ["Be seen by people", "and the machines they ask"],
    subtitle: "A free audit, a ranked fix list and fixed-price fixes for local businesses and startups.",
  },
} satisfies Record<string, VariantCopy>;

export type VariantId = keyof typeof variants;

export const variantClosing = {
  title: "Run the free audit on your site",
  body: "It takes about a minute. Your scores need no email.",
} as const;
