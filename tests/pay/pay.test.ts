import { describe, expect, it } from "vitest";
import {
  isRazorpayUrl,
  parseFixedPrice,
  payLinkFor,
  safeHttpsUrl,
  slugFromHref,
  upiLink,
  whatsappLink,
  whatsappNumber,
} from "@/lib/pay";

describe("safeHttpsUrl", () => {
  it("accepts https and rejects everything else", () => {
    expect(safeHttpsUrl("https://rzp.io/l/abc")).toBe("https://rzp.io/l/abc");
    expect(safeHttpsUrl("  https://pages.razorpay.com/x  ")).toBe("https://pages.razorpay.com/x");
    expect(safeHttpsUrl("http://rzp.io/l/abc")).toBeNull();
    expect(safeHttpsUrl("javascript:alert(1)")).toBeNull();
    expect(safeHttpsUrl("https://user:pw@evil.example/")).toBeNull();
    expect(safeHttpsUrl("not a url")).toBeNull();
    expect(safeHttpsUrl("")).toBeNull();
    expect(safeHttpsUrl(undefined)).toBeNull();
  });
});

describe("payLinkFor", () => {
  const env = {
    "technical-fixes:INR": "https://rzp.io/l/fix-inr",
    "technical-fixes:USD": "ftp://bad",
  };
  it("returns the configured https link for the slug and currency", () => {
    expect(payLinkFor("technical-fixes", "INR", env)).toBe("https://rzp.io/l/fix-inr");
  });
  it("ignores invalid and missing links", () => {
    expect(payLinkFor("technical-fixes", "USD", env)).toBeNull();
    expect(payLinkFor("seo-audit", "INR", env)).toBeNull();
  });
  it("is null with no env configured (the default build)", () => {
    expect(payLinkFor("technical-fixes", "INR")).toBeNull();
  });
});

describe("isRazorpayUrl", () => {
  it("recognises Razorpay hosts only", () => {
    expect(isRazorpayUrl("https://rzp.io/l/x")).toBe(true);
    expect(isRazorpayUrl("https://pages.razorpay.com/x")).toBe(true);
    expect(isRazorpayUrl("https://razorpay.com.evil.example/x")).toBe(false);
    expect(isRazorpayUrl("https://buy.stripe.com/x")).toBe(false);
  });
});

describe("price and slug parsing", () => {
  it("parses fixed prices and refuses 'From' prices", () => {
    expect(parseFixedPrice("$149")).toEqual({ currency: "USD", amount: 149 });
    expect(parseFixedPrice("₹9,999")).toEqual({ currency: "INR", amount: 9999 });
    expect(parseFixedPrice("₹3,999 per location")).toEqual({ currency: "INR", amount: 3999 });
    expect(parseFixedPrice("From $99")).toBeNull();
    expect(parseFixedPrice("$0")).toBeNull();
    expect(parseFixedPrice("Included in the Full audit · $39")).toBeNull();
  });
  it("reads the service slug from a contact CTA", () => {
    expect(slugFromHref("/contact?service=technical-fixes")).toBe("technical-fixes");
    expect(slugFromHref("/audit")).toBeNull();
  });
});

describe("upiLink", () => {
  it("builds an encoded upi:// link for a valid id", () => {
    const link = upiLink(9999, "noticr Fix sprint", { id: "noticr@okaxis", name: "noticr & co" });
    expect(link).not.toBeNull();
    const u = new URL(link!.replace("upi://", "https://upi.local/"));
    expect(u.searchParams.get("pa")).toBe("noticr@okaxis");
    expect(u.searchParams.get("pn")).toBe("noticr & co");
    expect(u.searchParams.get("am")).toBe("9999.00");
    expect(u.searchParams.get("cu")).toBe("INR");
    expect(u.searchParams.get("tn")).toBe("noticr Fix sprint");
  });
  it("is null without a valid id or amount", () => {
    expect(upiLink(100, "x", { id: "" })).toBeNull();
    expect(upiLink(100, "x", { id: "not-an-id" })).toBeNull();
    expect(upiLink(0, "x", { id: "a@okaxis" })).toBeNull();
  });
});

describe("WhatsApp", () => {
  it("normalises the number", () => {
    expect(whatsappNumber("+91 98765 43210")).toBe("919876543210");
    expect(whatsappNumber("12345")).toBeNull();
    expect(whatsappNumber(undefined)).toBeNull();
  });
  it("builds an encoded wa.me link", () => {
    expect(whatsappLink("Hi & hello?", "+91 98765 43210")).toBe("https://wa.me/919876543210?text=Hi%20%26%20hello%3F");
    expect(whatsappLink("Hi", "")).toBeNull();
  });
});
