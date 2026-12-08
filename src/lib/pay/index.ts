/**
 * Payment links, UPI and WhatsApp (paid-conversion work, Dec 2026).
 *
 * Pure and client-safe. Every value comes from a public env var set in Vercel; with none set, every
 * helper returns null and the site renders exactly as before. Next.js inlines NEXT_PUBLIC_* only
 * when the name is written out literally, so the map below lists each variable by name.
 *
 * Pay links are hosted checkouts (Razorpay Payment Pages or Payment Links, or any https checkout).
 * The site never handles card or bank details itself.
 */

export type PayCurrency = "USD" | "INR";

/** Literal reads so Next can inline them at build time. Keys: `<slug>:<currency>`. */
function readPayLinkEnv(): Record<string, string | undefined> {
  return {
    "seo-audit:INR": process.env.NEXT_PUBLIC_PAY_LINK_SEO_AUDIT_INR,
    "seo-audit:USD": process.env.NEXT_PUBLIC_PAY_LINK_SEO_AUDIT_USD,
    "geo-audit:INR": process.env.NEXT_PUBLIC_PAY_LINK_GEO_AUDIT_INR,
    "geo-audit:USD": process.env.NEXT_PUBLIC_PAY_LINK_GEO_AUDIT_USD,
    "technical-fixes:INR": process.env.NEXT_PUBLIC_PAY_LINK_TECHNICAL_FIXES_INR,
    "technical-fixes:USD": process.env.NEXT_PUBLIC_PAY_LINK_TECHNICAL_FIXES_USD,
    "monitoring:INR": process.env.NEXT_PUBLIC_PAY_LINK_MONITORING_INR,
    "monitoring:USD": process.env.NEXT_PUBLIC_PAY_LINK_MONITORING_USD,
    "ai-fact-check:INR": process.env.NEXT_PUBLIC_PAY_LINK_AI_FACT_CHECK_INR,
    "ai-fact-check:USD": process.env.NEXT_PUBLIC_PAY_LINK_AI_FACT_CHECK_USD,
    "local-ai-setup:INR": process.env.NEXT_PUBLIC_PAY_LINK_LOCAL_AI_SETUP_INR,
    "local-ai-setup:USD": process.env.NEXT_PUBLIC_PAY_LINK_LOCAL_AI_SETUP_USD,
    "ai-crawler-unblock:INR": process.env.NEXT_PUBLIC_PAY_LINK_AI_CRAWLER_UNBLOCK_INR,
    "ai-crawler-unblock:USD": process.env.NEXT_PUBLIC_PAY_LINK_AI_CRAWLER_UNBLOCK_USD,
    "travel-starter:INR": process.env.NEXT_PUBLIC_PAY_LINK_TRAVEL_STARTER_INR,
    "travel-starter:USD": process.env.NEXT_PUBLIC_PAY_LINK_TRAVEL_STARTER_USD,
  };
}

/** Accepts only absolute https URLs; anything else is treated as "not configured". */
export function safeHttpsUrl(raw: string | undefined | null): string | null {
  const v = raw?.trim();
  if (!v) return null;
  try {
    const u = new URL(v);
    if (u.protocol !== "https:" || !u.hostname || u.username || u.password) return null;
    return u.toString();
  } catch {
    return null;
  }
}

/** The checkout URL for one service in one currency, or null when none is configured. */
export function payLinkFor(
  slug: string,
  currency: PayCurrency,
  env: Record<string, string | undefined> = readPayLinkEnv(),
): string | null {
  return safeHttpsUrl(env[`${slug}:${currency}`]);
}

/** True for Razorpay-hosted checkouts, where the "Secure checkout by Razorpay" line is accurate. */
export function isRazorpayUrl(url: string): boolean {
  try {
    const h = new URL(url).hostname.toLowerCase();
    return h === "rzp.io" || h.endsWith(".rzp.io") || h === "razorpay.com" || h.endsWith(".razorpay.com");
  } catch {
    return false;
  }
}

/** Pulls the service slug from a CTA like "/contact?service=technical-fixes". */
export function slugFromHref(href: string): string | null {
  const m = /[?&]service=([a-z0-9-]+)/.exec(href);
  return m ? m[1] : null;
}

/**
 * Reads a display price ("$149", "₹9,999", "From $99", "₹3,999 per location").
 * Returns null for "From" prices (a person confirms those) and for anything unparseable.
 */
export function parseFixedPrice(display: string): { currency: PayCurrency; amount: number } | null {
  const m = /^([$₹])([\d,]+(?:\.\d+)?)/.exec(display.trim());
  if (!m) return null;
  const amount = Number(m[2].replace(/,/g, ""));
  if (!Number.isFinite(amount) || amount <= 0) return null;
  return { currency: m[1] === "₹" ? "INR" : "USD", amount };
}

// ---------------------------------------------------------------- UPI

const UPI_ID_RE = /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z][a-zA-Z0-9.-]{1,64}$/;

/**
 * A upi:// deep link (opens GPay, PhonePe, Paytm and other UPI apps on a phone).
 * Only for fixed INR amounts; null when NEXT_PUBLIC_UPI_ID is missing or malformed.
 */
export function upiLink(
  amountInr: number,
  note: string,
  env: { id?: string; name?: string } = {
    id: process.env.NEXT_PUBLIC_UPI_ID,
    name: process.env.NEXT_PUBLIC_UPI_NAME,
  },
): string | null {
  const id = env.id?.trim();
  if (!id || !UPI_ID_RE.test(id)) return null;
  if (!Number.isFinite(amountInr) || amountInr <= 0) return null;
  const params = new URLSearchParams({
    pa: id,
    pn: (env.name?.trim() || "noticr").slice(0, 50),
    am: amountInr.toFixed(2),
    cu: "INR",
    tn: note.slice(0, 60),
  });
  return `upi://pay?${params.toString()}`;
}

// ---------------------------------------------------------------- WhatsApp

/** Digits only, 8–15 long (E.164 without the plus); null otherwise. */
export function whatsappNumber(raw: string | undefined = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER): string | null {
  const digits = (raw ?? "").replace(/[\s()+-]/g, "");
  return /^\d{8,15}$/.test(digits) ? digits : null;
}

export const WHATSAPP_DEFAULT_TEXT = "Hi noticr, I'd like help with my website: ";

/** https://wa.me link with prefilled text (capped so the URL stays well under browser limits). */
export function whatsappLink(
  text: string = WHATSAPP_DEFAULT_TEXT,
  raw: string | undefined = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
): string | null {
  const n = whatsappNumber(raw);
  if (!n) return null;
  return `https://wa.me/${n}?text=${encodeURIComponent(text.slice(0, 1000))}`;
}
