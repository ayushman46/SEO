import { QUERY_MAX, QUERY_MIN, type CompetitorKind } from "./types";

/** Second-level public suffixes we see in practice (co.in, co.uk, com.au, org.in...). */
const SECOND_LEVEL = /^(co|com|net|org|gov|ac|edu|gen|firm|ind|res)\.[a-z]{2}$/;

/**
 * Registrable domain, approximately: "www.a.example.co.in" -> "example.co.in". Accepts a hostname
 * or a URL. Returns null when no usable hostname can be read.
 */
export function registrableDomain(input: string): string | null {
  let host = input.trim().toLowerCase();
  if (host === "") return null;
  if (/^[a-z][a-z0-9+.-]*:\/\//.test(host) || host.startsWith("//")) {
    try {
      host = new URL(host.startsWith("//") ? `https:${host}` : host).hostname;
    } catch {
      return null;
    }
  } else {
    host = host.split(/[/?#]/)[0].replace(/:\d+$/, "");
  }
  host = host.replace(/\.$/, "").replace(/^www\./, "");
  if (!/^[a-z0-9.-]+$/.test(host) || !host.includes(".")) return null;
  const parts = host.split(".").filter(Boolean);
  if (parts.length < 2) return null;
  const two = parts.slice(-2).join(".");
  return SECOND_LEVEL.test(two) && parts.length >= 3 ? parts.slice(-3).join(".") : two;
}

/**
 * Brand labels of directories, marketplaces and platforms. Matched against the first label of the
 * registrable domain, so "tripadvisor.in", "booking.com" and "maps.google.com" all count.
 */
const DIRECTORY_LABELS = new Set([
  "tripadvisor",
  "booking",
  "makemytrip",
  "justdial",
  "zomato",
  "swiggy",
  "google",
  "facebook",
  "instagram",
  "youtube",
  "wikipedia",
  "agoda",
  "airbnb",
  "goibibo",
  "practo",
  "sulekha",
  "indiamart",
  "holidify",
  "thrillophilia",
]);

export function classifyDomain(domain: string): CompetitorKind {
  const label = domain.split(".")[0] ?? "";
  return DIRECTORY_LABELS.has(label) ? "directory" : "business";
}

/**
 * Cleans a visitor-typed search phrase: drops control characters and markup-ish symbols,
 * collapses whitespace. Returns null when the result is outside QUERY_MIN..QUERY_MAX.
 */
export function sanitizeQuery(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const cleaned = raw
    .normalize("NFKC")
    .replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, " ")
    .replace(/[<>{}[\]\\`|^~]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (cleaned.length < QUERY_MIN || cleaned.length > QUERY_MAX) return null;
  // at least some letters or digits, not just punctuation
  if (!/[\p{L}\p{N}]{2,}/u.test(cleaned)) return null;
  return cleaned;
}

const ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&#x27;": "'",
  "&apos;": "'",
  "&nbsp;": " ",
};

/** Brave marks matches with <strong>; strip tags and decode the common entities. */
export function cleanTitle(raw: string): string {
  return raw
    .replace(/<[^>]*>/g, "")
    .replace(/&(?:amp|lt|gt|quot|#39|#x27|apos|nbsp);/g, (m) => ENTITIES[m] ?? m)
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 200);
}
