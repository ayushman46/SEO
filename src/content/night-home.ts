/** Copy that only the minimal home uses. Everything else comes from ./home and ./pricing. */
export const nightHome = {
  /** The H1, one string per line on wide screens. Together they equal `home.hero.title`. */
  titleLines: ["Be seen by people and by", "the machines they ask."],
  emphasis: "seen",
  subtitle: "A free audit shows what stops Google and AI assistants from reading your site. Then we fix it at a fixed price.",
  help: "Takes about a minute. Your scores need no email.",
  checksTitle: "What the audit checks",
  reportCta: "See a full sample report",
  closingTitle: "Run the free audit on your site",
} as const;
