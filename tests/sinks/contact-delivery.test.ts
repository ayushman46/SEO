import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/** The contact action sends every submission to the lead webhook and flags unconfirmed delivery. */

const insertContact = vi.fn<() => Promise<string | null>>();
const pendingAfter: (() => unknown)[] = [];

vi.mock("@/lib/db/contact", () => ({ insertContact: () => insertContact() }));
vi.mock("next/headers", () => ({ headers: async () => new Headers({ "x-forwarded-for": "203.0.113.7" }) }));
vi.mock("next/server", () => ({ after: (fn: () => unknown) => void pendingAfter.push(fn) }));

import { submitContact } from "@/app/actions/contact";
import { CONTACT_HONEYPOT_FIELD } from "@/app/actions/contact-schema";
import { resetMemoryRateLimit } from "@/lib/security/rate-limit";

const SINK_VARS = ["DATABASE_URL", "RESEND_API_KEY", "CONTACT_NOTIFY_EMAIL", "MAIL_FROM", "LEAD_WEBHOOK_URL", "LEAD_WEBHOOK_SECRET"] as const;
const HOOK = "https://hooks.example.com/exec";

let fetchMock: ReturnType<typeof vi.fn<(url: string, init: RequestInit) => Promise<Response>>>;

function form(extra: Record<string, string> = {}): FormData {
  const fd = new FormData();
  const values: Record<string, string> = {
    name: "Ada Lovelace",
    email: "ada@example.com",
    service: "technical-fixes",
    message: "Please run the Fix sprint on our site.",
    consent: "on",
    ...extra,
  };
  for (const [k, v] of Object.entries(values)) fd.set(k, v);
  return fd;
}

const webhookCalls = () => fetchMock.mock.calls.filter(([url]) => String(url).startsWith(HOOK));
const webhookBody = (i = 0) => JSON.parse(String(webhookCalls()[i][1].body)) as Record<string, unknown>;

beforeEach(() => {
  for (const k of SINK_VARS) vi.stubEnv(k, "");
  vi.spyOn(console, "info").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
  fetchMock = vi.fn(async () => new Response("ok", { status: 200 }));
  vi.stubGlobal("fetch", fetchMock);
  insertContact.mockReset().mockResolvedValue(null);
  pendingAfter.length = 0;
  resetMemoryRateLimit();
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("submitContact delivery", () => {
  it("posts the enquiry to the webhook (no IP, no hash) and confirms delivery", async () => {
    vi.stubEnv("LEAD_WEBHOOK_URL", HOOK);
    const state = await submitContact(null, form({ company: "Engines Ltd" }));
    expect(state).toEqual({ ok: true, message: expect.any(String) });
    expect(webhookCalls()).toHaveLength(1);
    const body = webhookBody();
    expect(body).toMatchObject({
      type: "contact",
      name: "Ada Lovelace",
      email: "ada@example.com",
      company: "Engines Ltd",
      service: "technical-fixes",
      message: "Please run the Fix sprint on our site.",
      storedInDatabase: false,
    });
    expect(typeof body.submittedAt).toBe("string");
    const raw = String(webhookCalls()[0][1].body);
    expect(raw).not.toContain("203.0.113.7");
    expect(raw).not.toMatch(/ipHash|ip_hash|userAgent/);
  });

  it("sends an order (with the server-checked quote) as type order", async () => {
    vi.stubEnv("LEAD_WEBHOOK_URL", HOOK);
    const state = await submitContact(
      null,
      form({
        service: "ai-crawler-unblock",
        quote_currency: "USD",
        quote_total: "49",
        quote_fixed: "true",
        quote_items: JSON.stringify([{ serviceSlug: "ai-crawler-unblock", label: "AI crawler unblock", price: 49, from: false }]),
      }),
    );
    expect(state.ok).toBe(true);
    const body = webhookBody();
    expect(body.type).toBe("order");
    expect(body.quote).toMatchObject({ currency: "USD", version: 1 });
    expect(typeof body.quoteSummary).toBe("string");
  });

  it("returns ok with an unconfirmed fallback when no sink confirmed it", async () => {
    const state = await submitContact(null, form({ website: "example.com" }));
    expect(state.ok).toBe(true);
    if (!state.ok) throw new Error("unreachable");
    expect(state.unconfirmed?.subject).toBe("noticr enquiry: Ada Lovelace");
    expect(state.unconfirmed?.text).toContain("Please run the Fix sprint on our site.");
    expect(state.unconfirmed?.text).toContain("Website: https://example.com/");
    expect(webhookCalls()).toHaveLength(0);
  });

  it("returns an unconfirmed fallback when the webhook fails and nothing else worked", async () => {
    vi.stubEnv("LEAD_WEBHOOK_URL", HOOK);
    fetchMock.mockResolvedValue(new Response("down", { status: 503 }));
    const state = await submitContact(null, form());
    expect(state.ok && state.unconfirmed).toBeTruthy();
  });

  it("no fallback when the database stored it, even without a webhook", async () => {
    insertContact.mockResolvedValue("00000000-0000-4000-8000-000000000001");
    const state = await submitContact(null, form());
    expect(state).toEqual({ ok: true, message: expect.any(String) });
  });

  it("no fallback when the email was accepted", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("CONTACT_NOTIFY_EMAIL", "team@example.com");
    const state = await submitContact(null, form());
    expect(state).toEqual({ ok: true, message: expect.any(String) });
    expect(fetchMock.mock.calls.some(([url]) => String(url).includes("api.resend.com"))).toBe(true);
  });

  it("honeypot: plain success, nothing sent, no fallback", async () => {
    vi.stubEnv("LEAD_WEBHOOK_URL", HOOK);
    const state = await submitContact(null, form({ [CONTACT_HONEYPOT_FIELD]: "bot" }));
    expect(state).toEqual({ ok: true, message: expect.any(String) });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(insertContact).not.toHaveBeenCalled();
  });

  it("logs no UNDELIVERED error in production when only the webhook worked", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("LEAD_WEBHOOK_URL", HOOK);
    await submitContact(null, form());
    while (pendingAfter.length) await pendingAfter.shift()!();
    const errors = (console.error as unknown as { mock: { calls: unknown[][] } }).mock.calls.map((c) => String(c[0]));
    expect(errors.join("\n")).not.toContain("UNDELIVERED");
  });
});
