import type { Cta, FaqItem, FeatureItem, PageCopy } from "./types";
import { services } from "./services";
import { contactHrefFor } from "./contact";
import { catalogItem, formatPrice } from "@/lib/quote/catalog";

/**
 * /for-travel: the landing page for travel and tourism businesses in India (homestays,
 * guesthouses, havelis, cafés, yoga, dive and surf schools, camps, houseboats).
 * Honesty rules (docs/MARKET_RESEARCH_3_FULL.md, docs/COPY_STYLE.md): no promised rankings,
 * bookings or AI mentions, no "only"/"nobody else" claims. The free audit is one model's reading
 * of the site, never what ChatGPT or Google say; what they say is checked by a person, in the package.
 */

export const TRAVEL_PATH = "/for-travel";

const SLUG = "travel-starter";

/** The package as listed on /services (one source for its name, scope and price). */
export const travelService = (() => {
  const s = services.find((x) => x.slug === SLUG);
  if (!s) throw new Error(`The ${SLUG} service is missing from src/content/services.ts`);
  return s;
})();

const item = catalogItem(SLUG);
/** "₹7,999" and "$99", read from the catalog. */
export const travelPrices = {
  inr: formatPrice(item.inr!.amount, "INR"),
  usd: formatPrice(item.usd.amount, "USD"),
} as const;

export const travelPage = {
  metaTitle: "SEO and AI search checks for travel businesses",
  metaDescription: `For homestays, guesthouses, cafés and activity schools in India: see who Google and ChatGPT name for your town. Fixed price ${travelPrices.inr}.`,
  kicker: "For travel businesses",
  title: "Find out what ChatGPT and Google tell tourists about your town, and why it's not you.",
  intro:
    "Every guest who books through your own site or WhatsApp is a booking with no commission to pay. We make your facts easy for Google and AI assistants to read, so more of the guests who search can find you directly.",
} satisfies PageCopy;

/** Under the audit form in the hero. */
export const travelHeroNote = {
  body: "The free audit reads your homepage and up to five more pages in about a minute. It is one model's reading of your site, not what ChatGPT or Google say. In the package below, a person asks them.",
  packageLink: { label: "See the Travel visibility starter", href: "#package" },
} as const;

export const travelChecks = {
  kicker: "What we check",
  title: "What we check for travel businesses",
  intro: "Five things decide whether a guest who asks Google or an AI assistant about your town gets your name and your facts.",
  items: [
    {
      icon: "map-pin",
      title: "Your Google Business Profile",
      body: "Categories, check-in or opening hours, photos, and a booking or WhatsApp link that works.",
    },
    {
      icon: "list",
      title: "Your facts match your listings",
      body: "The price per night, room types, check-in time and address on your site should match Booking.com, Airbnb or MakeMyTrip. When they disagree, neither a guest nor an assistant can tell which one is right.",
    },
    {
      icon: "bot",
      title: "AI crawlers can reach your site",
      body: "Some hosts and security settings turn away the crawlers ChatGPT and Perplexity use. We check what they get, with a simulated request from our servers.",
    },
    {
      icon: "file",
      title: "Pages that answer guest questions",
      body: "Price per night, check-in time, distance to the beach or ghat, parking, pets, the nearest station. Written as plain text on your site, not only inside photos or Instagram posts.",
    },
    {
      icon: "search",
      title: "An English page and a Hindi or regional page",
      body: "Guests search in more than one language. We check that your key facts appear in English and in Hindi or your regional language, and that both say the same thing.",
    },
  ] satisfies FeatureItem[],
} as const;

export const travelWhoInstead = {
  kicker: "Where guests are sent",
  title: "Who shows up instead of you",
  paragraphs: [
    "When a tourist asks for a quiet homestay near Anjuna with parking, Google and AI assistants answer from pages they can read: listing sites, travel blogs, review pages and the few local businesses whose own sites state their facts plainly.",
    "If your site is a photo gallery and a WhatsApp button, there is little for them to repeat. So they name your Booking.com or Airbnb listing, where each booking costs you a commission, or a competitor whose site answers the question.",
    "We cannot control what Google or an AI shows. We can make sure that when they look for your facts, they find the same ones on your site, your profile and your listings.",
  ],
} as const;

export const travelPackage = {
  id: "package",
  kicker: "The package",
  title: travelService.name,
  summary: travelService.description,
  deliverables: travelService.deliverables,
  priceLabel: "Fixed price",
  /** India first: this page is for businesses in India. */
  price: travelPrices.inr,
  priceNote: `${travelPrices.usd} outside India. Prices exclude applicable taxes, and nothing starts until you accept a written quote.`,
  cta: { label: "Order the travel starter", href: contactHrefFor(SLUG) } satisfies Cta,
  secondaryCta: { label: "Compare every service", href: `/services#${SLUG}` } satisfies Cta,
} as const;

export const travelFaqHeading = { kicker: "FAQ", title: "Questions from travel businesses" } as const;

export const travelFaq = [
  {
    q: "Will this bring me more direct bookings?",
    a: "We cannot promise that. Bookings depend on your prices, reviews, season and what platforms choose to show. We fix what stops Google and AI assistants from finding your own facts, and show you the before and after.",
  },
  {
    q: "Can you get ChatGPT to recommend my homestay?",
    a: "No. We cannot control what ChatGPT, Google or any assistant says, and answers change between runs. We make your facts clear and consistent in the places they read, which is the part in your control.",
  },
  {
    q: `What do I get for ${travelPrices.inr}?`,
    a: `${travelPrices.inr} (or ${travelPrices.usd} outside India) covers one property: the Google Business Profile tidy-up, a fact sheet and FAQ page, matching facts on your site and up to 3 listing sites, an AI crawler check and a re-check after 30 days.`,
  },
  {
    q: "Do you need my Booking.com, Airbnb or Google passwords?",
    a: "No. We never ask for passwords. We send you exactly what to change and where, or walk you through it on a screen-share, and you make the changes yourself.",
  },
  {
    q: "Do you write the Hindi or regional-language page?",
    a: "We check it rather than write it. We report whether your key facts appear in Hindi or your regional language and match the English page, only for languages our team can read, and we tell you which those are before we start.",
  },
] satisfies FaqItem[];

export const travelClosing = {
  title: "Start with the free audit of your site",
  body: "It takes about a minute and shows what Google and AI assistants can and cannot read on your site. If you want us to do the work, order the travel starter.",
  primaryCta: { label: "Run a free audit", href: "/audit" } satisfies Cta,
  secondaryCta: travelPackage.cta,
} as const;
