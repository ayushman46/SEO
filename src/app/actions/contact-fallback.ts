/**
 * Fallback contact links shown after a contact/order submission that no delivery sink confirmed
 * (no database row, no email accepted, no webhook accepted). Pure and client-safe: no
 * "use server" (a server-action module may only export async functions) and no server imports.
 *
 * The server builds the text (buildFallbackText) and returns it in ContactFormState; the form
 * builds wa.me / mailto links from NEXT_PUBLIC_WHATSAPP_NUMBER / NEXT_PUBLIC_CONTACT_EMAIL.
 */

export interface ContactFallback {
  subject: string;
  text: string;
}

/** Cap for the text carried in the action result (code points). */
export const FALLBACK_TEXT_MAX = 3000;
/** wa.me and mailto URLs get long fast once percent-encoded; keep them well under ~2,000 chars of text. */
export const WHATSAPP_TEXT_MAX = 1500;
export const MAILTO_BODY_MAX = 1500;
const SUBJECT_MAX = 120;

/** Cuts to `max` code points (never splits a surrogate pair), adding "…" when cut. */
export function truncateText(text: string, max: number): string {
  const chars = Array.from(text);
  if (chars.length <= max) return text;
  return `${chars.slice(0, Math.max(0, max - 1)).join("")}…`;
}

// Control characters except tab and newline; bidi controls (they can disguise text in a chat app).
const UNSAFE_CHARS = /[\u0000-\u0008\u000B-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g;

const clean = (s: string): string => s.replace(/\r\n?/g, "\n").replace(UNSAFE_CHARS, "");
const oneLine = (s: string): string => clean(s).replace(/\s+/g, " ").trim();

export interface FallbackTextInput {
  kind: "enquiry" | "order request";
  name: string;
  email: string;
  company?: string;
  website?: string;
  service: string;
  message: string;
  /** short plain-text lines about an attached quote/audit */
  extraLines?: string[];
}

/** The message the visitor can re-send by WhatsApp or email, capped at FALLBACK_TEXT_MAX. */
export function buildFallbackText(input: FallbackTextInput): ContactFallback {
  const lines = [
    `Hi noticr, I just sent this ${input.kind} through your contact form:`,
    "",
    `Name: ${oneLine(input.name)}`,
    `Email: ${oneLine(input.email)}`,
    ...(input.company ? [`Company: ${oneLine(input.company)}`] : []),
    ...(input.website ? [`Website: ${oneLine(input.website)}`] : []),
    `Service: ${oneLine(input.service)}`,
    ...(input.extraLines ?? []).map(oneLine).filter((l) => l !== ""),
    "",
    clean(input.message).trim(),
  ];
  return {
    subject: truncateText(oneLine(`noticr ${input.kind}: ${input.name}`), SUBJECT_MAX),
    text: truncateText(lines.join("\n"), FALLBACK_TEXT_MAX),
  };
}

/** wa.me wants the full international number as digits only. Null when it can't be one. */
export function normalizeWhatsAppNumber(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!/^\+?[\d\s().-]+$/.test(trimmed)) return null;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15 && !digits.startsWith("0") ? digits : null;
}

/** Deliberately strict: a value that could add mailto headers (?, &, %, spaces) is refused. */
export function normalizeContactEmail(raw: string | undefined): string | null {
  if (!raw) return null;
  const v = raw.trim();
  return v.length <= 254 && /^[A-Za-z0-9._+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/.test(v) ? v : null;
}

export interface FallbackLinks {
  whatsapp: string | null;
  mailto: string | null;
}

export function buildFallbackLinks(
  fallback: ContactFallback,
  config: { whatsappNumber?: string; contactEmail?: string },
): FallbackLinks {
  const number = normalizeWhatsAppNumber(config.whatsappNumber);
  const email = normalizeContactEmail(config.contactEmail);
  const whatsapp = number
    ? `https://wa.me/${number}?text=${encodeURIComponent(truncateText(fallback.text, WHATSAPP_TEXT_MAX))}`
    : null;
  // RFC 6068: line breaks in a mailto body are %0D%0A.
  const body = truncateText(fallback.text, MAILTO_BODY_MAX).replace(/\r?\n/g, "\r\n");
  const mailto = email
    ? `mailto:${email}?subject=${encodeURIComponent(fallback.subject)}&body=${encodeURIComponent(body)}`
    : null;
  return { whatsapp, mailto };
}
