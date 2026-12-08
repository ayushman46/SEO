import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import {
  TRAVEL_PATH,
  travelChecks,
  travelClosing,
  travelFaq,
  travelHeroNote,
  travelPackage,
  travelPage,
  travelPrices,
  travelService,
  travelWhoInstead,
} from "@/content/travel";
import { site } from "@/content/site";
import { homeMeta, sampleReportMeta } from "@/content/home";
import { servicesPage } from "@/content/services";
import { pricingPage } from "@/content/pricing";
import { aboutPage } from "@/content/about";
import { contactPage } from "@/content/contact";
import { auditPage } from "@/content/audit";
import { methodologyPage } from "@/content/methodology";
import { botPage } from "@/content/bot";
import { privacyMeta, termsMeta } from "@/content/legal";
import { TITLE_SUFFIX, serializeJsonLd } from "@/lib/seo";
import sitemap from "@/app/sitemap";
import { llmsTxtWithIndustries } from "@/app/llms.txt/industries";
import { travelJsonLd, travelMetadata } from "@/app/(marketing)/for-travel/seo";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: () => {}, prefetch: () => {} }),
  usePathname: () => TRAVEL_PATH,
  useSearchParams: () => new URLSearchParams(),
}));

const copy = JSON.stringify({
  travelPage,
  travelHeroNote,
  travelChecks,
  travelWhoInstead,
  travelPackage,
  travelFaq,
  travelClosing,
});
const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

describe("/for-travel metadata", () => {
  it("rendered title is 30-60 chars with the brand once, description 120-155", () => {
    const rendered = travelPage.metaTitle + TITLE_SUFFIX;
    expect(rendered.length).toBeGreaterThanOrEqual(30);
    expect(rendered.length).toBeLessThanOrEqual(60);
    expect(rendered.match(/noticr/gi)).toHaveLength(1);
    expect(travelPage.metaDescription.length).toBeGreaterThanOrEqual(120);
    expect(travelPage.metaDescription.length).toBeLessThanOrEqual(155);
  });

  it("title and description are unique across the site", () => {
    const others = [homeMeta, sampleReportMeta, servicesPage, pricingPage, aboutPage, contactPage, auditPage, methodologyPage, botPage, privacyMeta, termsMeta];
    expect(others.map((p) => p.metaTitle)).not.toContain(travelPage.metaTitle);
    expect(others.map((p) => p.metaDescription)).not.toContain(travelPage.metaDescription);
  });

  it("sets the canonical, Open Graph URL and Twitter card", () => {
    expect(travelMetadata.alternates?.canonical).toBe("/for-travel");
    expect(travelMetadata.openGraph?.url).toBe("/for-travel");
    expect(travelMetadata.twitter).toMatchObject({ card: "summary_large_image" });
    expect(travelMetadata.robots).toBeUndefined();
  });
});

describe("/for-travel JSON-LD", () => {
  it("emits WebPage, BreadcrumbList, Service and FAQPage with every FAQ", () => {
    const nodes = travelJsonLd();
    expect(nodes.map((n) => n["@type"])).toEqual(["WebPage", "BreadcrumbList", "Service", "FAQPage"]);
    expect(nodes[2].name).toBe("Travel visibility starter");
    expect((nodes[3].mainEntity as unknown[]).length).toBe(travelFaq.length);
    const out = serializeJsonLd(nodes);
    expect(out).not.toContain("[PLACEHOLDER");
    expect(out).toContain("/for-travel");
    // Service nodes never carry prices (see serviceLd).
    expect(JSON.stringify(nodes[2])).not.toMatch(/"price"/);
  });
});

describe("/for-travel copy", () => {
  it("leads with the travel line and frames direct bookings against commission", () => {
    expect(travelPage.title).toBe("Find out what ChatGPT and Google tell tourists about your town, and why it's not you.");
    expect(travelPage.intro).toMatch(/no commission/);
    expect(travelWhoInstead.title).toBe("Who shows up instead of you");
    expect(travelWhoInstead.paragraphs.join(" ")).toMatch(/commission/);
  });

  it("checks the five things travel businesses need", () => {
    expect(travelChecks.title).toBe("What we check for travel businesses");
    const text = JSON.stringify(travelChecks.items);
    expect(travelChecks.items).toHaveLength(5);
    for (const needle of [
      "Google Business Profile",
      "Booking.com",
      "Airbnb",
      "MakeMyTrip",
      "AI crawlers",
      "price per night",
      "check-in",
      "beach or ghat",
      "parking",
      "pets",
      "English",
      "Hindi or your regional language",
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it("is honest: no promised bookings, rankings or AI mentions, no exclusivity", () => {
    expect(copy).not.toMatch(
      /only provider|nobody else|no one else|the only (service|company|agency|one)|unique in the market|guarantee|we promise|will (rank|be cited|be recommended)|more bookings guaranteed|trusted by|used by \d/i,
    );
    expect(copy).not.toMatch(/sign[ -]?up|log[ -]?in|dashboard|account/i);
    expect(travelFaq[0].a).toMatch(/^We cannot promise that\./);
    expect(travelFaq[1].a).toMatch(/^No\./);
    expect(travelService.deliverables.join(" ")).toMatch(/Not promised: more bookings, a ranking or a mention in any AI answer/);
    // The free audit is one model's reading; what ChatGPT and Google say is checked by a person.
    expect(travelHeroNote.body).toMatch(/not what ChatGPT or Google say/);
    expect(travelService.deliverables.join(" ")).toMatch(/typed by a person into ChatGPT and Google/);
    // The crawler check is simulated.
    const crawler = travelChecks.items.find((i) => /crawler/i.test(i.title))!;
    expect(crawler.body).toMatch(/simulated/);
  });

  it("follows the house style", () => {
    const banned =
      /\b(a handful|simpl[ey]|affordab\w*|increasingly|seamless\w*|robust|leverag\w*|empower\w*|game[- ]chang\w*|cutting[- ]edge|supercharg\w*|effortless\w*|elevate|delve|journey|landscape|in today's|nobody can)\b/i;
    expect(copy).not.toMatch(banned);
    expect(copy).not.toMatch(/Noticr|NOTICR/);
    for (const t of [travelPage.title, travelChecks.title, travelWhoInstead.title, travelPackage.title, travelClosing.title]) {
      expect(t.trim().endsWith("?"), t).toBe(false);
    }
    for (const p of [...travelWhoInstead.paragraphs, ...travelChecks.items.map((i) => i.body), travelPage.intro]) {
      expect(words(p), p.slice(0, 40)).toBeLessThanOrEqual(90);
    }
  });

  it("has five short FAQ answers", () => {
    expect(travelFaq).toHaveLength(5);
    for (const f of travelFaq) {
      expect(f.q.endsWith("?"), f.q).toBe(true);
      expect(words(f.a), f.q).toBeLessThanOrEqual(75);
    }
  });

  it("prices the package from the catalog", () => {
    expect(travelPrices).toEqual({ inr: "₹7,999", usd: "$99" });
    expect(travelPackage.price).toBe("₹7,999");
    expect(travelPackage.priceNote).toMatch(/^\$99 outside India\./);
    expect(travelService.priceFrom).toBe("$99");
    expect(travelPackage.cta.href).toMatch(/^\/contact\?service=/);
  });
});

describe("/for-travel is linked", () => {
  it("from the footer Services group, the sitemap and llms.txt", () => {
    const footer = site.footerGroups.find((g) => g.title === "Services")!;
    expect(footer.links).toContainEqual({ label: "For travel businesses", href: "/for-travel" });
    expect(sitemap().some((e) => e.url.endsWith("/for-travel"))).toBe(true);
    const txt = llmsTxtWithIndustries();
    expect(txt).toMatch(/^- \[For travel businesses\]\(https?:\/\/.+\/for-travel\): .+$/m);
    expect(txt.indexOf("## For your business")).toBeLessThan(txt.indexOf("## Optional"));
    expect(txt).toMatch(/^- \[Travel visibility starter\]\(https?:\/\/.+\/services#travel-starter\): .+$/m);
  });
});

describe("/for-travel page structure", () => {
  it("renders the hero with the audit form, the sections in order, the package and the FAQ", async () => {
    const { default: Page } = await import("@/app/(marketing)/for-travel/page");
    const html = renderToStaticMarkup(createElement(Page));
    expect(html.match(/<h1\b/g)).toHaveLength(1);
    expect(html).toContain("tell tourists about your town");
    expect(html).toMatch(/<form[^>]*action="\/audit"/);
    for (const t of ["What we check for travel businesses", "Who shows up instead of you", "Questions from travel businesses"]) {
      expect(html).toContain(t);
    }
    const order = [
      'id="page-title"',
      'id="travel-checks-title"',
      'id="travel-instead-title"',
      'id="travel-package-title"',
      'id="travel-faq-title"',
      'id="closing-title"',
    ].map((t) => html.indexOf(t));
    for (const i of order) expect(i).toBeGreaterThan(-1);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    expect(html).toContain('id="package"');
    expect(html).toContain('href="#package"');
    for (const f of travelFaq) expect(html).toContain(f.q.replace(/'/g, "&#x27;"));
    expect(html).toContain('type="application/ld+json"');
  });
});
