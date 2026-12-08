import { describe, expect, it } from "vitest";
import {
  FALLBACK_TEXT_MAX,
  MAILTO_BODY_MAX,
  WHATSAPP_TEXT_MAX,
  buildFallbackLinks,
  buildFallbackText,
  normalizeContactEmail,
  normalizeWhatsAppNumber,
  truncateText,
} from "@/app/actions/contact-fallback";

const input = {
  kind: "order request" as const,
  name: "Ada Lovelace",
  email: "ada@example.com",
  company: "Analytical Engines",
  website: "https://example.com/",
  service: "technical-fixes",
  message: "Line one & two?\r\nLine #2 = 100%",
  extraLines: ["Quote (USD): $149 for Fix sprint"],
};

describe("truncateText", () => {
  it("keeps short text, cuts long text with an ellipsis and never splits an emoji", () => {
    expect(truncateText("abc", 3)).toBe("abc");
    expect(truncateText("abcdef", 4)).toBe("abc…");
    const cut = truncateText("😀😀😀😀", 3);
    expect(cut).toBe("😀😀…");
    expect(Array.from(cut)).toHaveLength(3);
  });
});

describe("buildFallbackText", () => {
  it("includes the details and the message, normalises line breaks and strips control/bidi characters", () => {
    const f = buildFallbackText({ ...input, name: "Ada\u202E Lovelace\u0007" });
    expect(f.subject).toBe("noticr order request: Ada Lovelace");
    expect(f.text).toContain("Email: ada@example.com");
    expect(f.text).toContain("Quote (USD): $149 for Fix sprint");
    expect(f.text).toContain("Line one & two?\nLine #2 = 100%");
    expect(f.text).not.toMatch(/[\r\u0007\u202E]/);
  });

  it("caps the text", () => {
    const f = buildFallbackText({ ...input, message: "x".repeat(5000) });
    expect(Array.from(f.text).length).toBe(FALLBACK_TEXT_MAX);
    expect(f.text.endsWith("…")).toBe(true);
  });
});

describe("normalizers", () => {
  it("WhatsApp: digits only, 8-15 digits, international", () => {
    expect(normalizeWhatsAppNumber("+91 98765-43210")).toBe("919876543210");
    expect(normalizeWhatsAppNumber("(415) 555 0100 1")).toBe("41555501001");
    expect(normalizeWhatsAppNumber(undefined)).toBeNull();
    expect(normalizeWhatsAppNumber("")).toBeNull();
    expect(normalizeWhatsAppNumber("12345")).toBeNull();
    expect(normalizeWhatsAppNumber("09876543210")).toBeNull();
    expect(normalizeWhatsAppNumber("+91abc9876543210")).toBeNull();
  });

  it("email: refuses anything that could add mailto headers", () => {
    expect(normalizeContactEmail(" hello@noticr.com ")).toBe("hello@noticr.com");
    expect(normalizeContactEmail("a@b.com?bcc=x@y.com")).toBeNull();
    expect(normalizeContactEmail("a b@c.com")).toBeNull();
    expect(normalizeContactEmail("nope")).toBeNull();
    expect(normalizeContactEmail(undefined)).toBeNull();
  });
});

describe("buildFallbackLinks", () => {
  const fallback = buildFallbackText(input);

  it("returns no links when neither variable is set (form unchanged)", () => {
    expect(buildFallbackLinks(fallback, {})).toEqual({ whatsapp: null, mailto: null });
    expect(buildFallbackLinks(fallback, { whatsappNumber: "bad", contactEmail: "bad" })).toEqual({ whatsapp: null, mailto: null });
  });

  it("builds an encoded wa.me link whose text round-trips", () => {
    const { whatsapp } = buildFallbackLinks(fallback, { whatsappNumber: "+91 98765 43210" });
    expect(whatsapp).not.toBeNull();
    const u = new URL(whatsapp!);
    expect(u.origin + u.pathname).toBe("https://wa.me/919876543210");
    expect([...u.searchParams.keys()]).toEqual(["text"]);
    expect(u.searchParams.get("text")).toBe(fallback.text);
    expect(whatsapp).not.toMatch(/[\s#&]/);
  });

  it("builds a mailto link with an encoded subject and a CRLF body, no injected headers", () => {
    const { mailto } = buildFallbackLinks(fallback, { contactEmail: "hello@noticr.com" });
    expect(mailto!.startsWith("mailto:hello@noticr.com?subject=")).toBe(true);
    const query = mailto!.slice(mailto!.indexOf("?") + 1);
    const params = new URLSearchParams(query.replace(/\+/g, "%2B"));
    expect([...params.keys()]).toEqual(["subject", "body"]);
    expect(params.get("subject")).toBe(fallback.subject);
    expect(params.get("body")).toBe(fallback.text.replace(/\n/g, "\r\n"));
    expect(mailto).toContain("%0D%0A");
    expect(mailto).not.toMatch(/[\s#]/);
  });

  it("truncates long text for both links", () => {
    const long = buildFallbackText({ ...input, message: "é".repeat(5000) });
    const { whatsapp, mailto } = buildFallbackLinks(long, { whatsappNumber: "+919876543210", contactEmail: "hello@noticr.com" });
    const text = new URL(whatsapp!).searchParams.get("text")!;
    expect(Array.from(text).length).toBe(WHATSAPP_TEXT_MAX);
    const body = decodeURIComponent(mailto!.split("&body=")[1]);
    expect(Array.from(body.replace(/\r\n/g, "\n")).length).toBe(MAILTO_BODY_MAX);
  });
});
