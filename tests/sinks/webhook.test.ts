import { createHmac } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi, type MockInstance } from "vitest";
import {
  LEAD_WEBHOOK_SIGNATURE_HEADER,
  LEAD_WEBHOOK_SIGNATURE_PARAM,
  LEAD_WEBHOOK_TIMEOUT_MS,
  buildLeadWebhookBody,
  getLeadWebhookConfig,
  isLeadWebhookConfigured,
  sendLeadWebhook,
  signLeadWebhookBody,
} from "@/lib/sinks/webhook";

const URL_WITH_TOKEN = "https://hooks.example.com/exec?token=url-token-never-logged";
const SECRET = "s3cret-value-never-logged-0123456789";
const NOW = new Date("2026-12-09T10:15:00.000Z");

type FetchArgs = [string, RequestInit];
let fetchMock: ReturnType<typeof vi.fn<(...args: FetchArgs) => Promise<Response>>>;
let errors: MockInstance<typeof console.error>;

beforeEach(() => {
  vi.stubEnv("LEAD_WEBHOOK_URL", "");
  vi.stubEnv("LEAD_WEBHOOK_SECRET", "");
  fetchMock = vi.fn(async () => new Response("ok", { status: 200 }));
  vi.stubGlobal("fetch", fetchMock);
  errors = vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const logged = () =>
  [...errors.mock.calls, ...(console.warn as unknown as MockInstance).mock.calls].map((c) => String(c[0])).join("\n");

describe("getLeadWebhookConfig", () => {
  it("is null when unset or blank", () => {
    expect(getLeadWebhookConfig({})).toBeNull();
    expect(getLeadWebhookConfig({ LEAD_WEBHOOK_URL: "   " })).toBeNull();
    expect(isLeadWebhookConfigured({})).toBe(false);
  });

  it("accepts https only, never credentials in the URL, and never logs the value", () => {
    expect(getLeadWebhookConfig({ LEAD_WEBHOOK_URL: " https://h.example.com/x " })).toEqual({
      url: "https://h.example.com/x",
      secret: null,
    });
    for (const bad of ["http://h.example.com/x", "ftp://h.example.com", "javascript:alert(1)", "not a url", "https://u:p@h.example.com/"]) {
      expect(getLeadWebhookConfig({ LEAD_WEBHOOK_URL: bad })).toBeNull();
    }
    expect(logged()).toContain("LEAD_WEBHOOK_URL");
    expect(logged()).not.toContain("h.example.com");
  });

  it("reads the optional secret", () => {
    expect(getLeadWebhookConfig({ LEAD_WEBHOOK_URL: "https://h.example.com", LEAD_WEBHOOK_SECRET: SECRET })?.secret).toBe(SECRET);
  });
});

describe("buildLeadWebhookBody", () => {
  it("puts type and submittedAt first and drops undefined, IP and user-agent fields", () => {
    const body = buildLeadWebhookBody(
      "contact",
      { name: "Ada", ip: "203.0.113.7", ipHash: "abc", userAgent: "UA", type: "spoof", submittedAt: "x", nothing: undefined, n: null },
      NOW,
    );
    expect(JSON.parse(body)).toEqual({ type: "contact", submittedAt: NOW.toISOString(), name: "Ada", n: null });
    expect(body).not.toContain("203.0.113.7");
  });
});

describe("signLeadWebhookBody", () => {
  it("is the lowercase hex HMAC-SHA256 of the raw body", () => {
    const body = '{"type":"contact","message":"ünïcødé ✓"}';
    const expected = createHmac("sha256", SECRET).update(Buffer.from(body, "utf8")).digest("hex");
    expect(signLeadWebhookBody(body, SECRET)).toBe(expected);
    expect(expected).toMatch(/^[0-9a-f]{64}$/);
  });
});

describe("sendLeadWebhook", () => {
  it("does nothing and returns false when unconfigured", async () => {
    await expect(sendLeadWebhook("contact", { name: "Ada" })).resolves.toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("POSTs JSON with a verifiable signature (header + query param) and a timeout", async () => {
    vi.stubEnv("LEAD_WEBHOOK_URL", URL_WITH_TOKEN);
    vi.stubEnv("LEAD_WEBHOOK_SECRET", SECRET);
    await expect(sendLeadWebhook("order", { name: "Ada", message: "Hi" }, { now: NOW })).resolves.toBe(true);
    expect(fetchMock).toHaveBeenCalledOnce();
    const [target, init] = fetchMock.mock.calls[0];
    const body = String(init.body);
    expect(JSON.parse(body)).toEqual({ type: "order", submittedAt: NOW.toISOString(), name: "Ada", message: "Hi" });
    const headers = init.headers as Record<string, string>;
    const sig = createHmac("sha256", SECRET).update(body).digest("hex");
    expect(init.method).toBe("POST");
    expect(headers["Content-Type"]).toContain("application/json");
    expect(headers[LEAD_WEBHOOK_SIGNATURE_HEADER]).toBe(sig);
    const u = new URL(target);
    expect(u.searchParams.get(LEAD_WEBHOOK_SIGNATURE_PARAM)).toBe(sig);
    expect(u.searchParams.get("token")).toBe("url-token-never-logged");
    expect(init.signal).toBeInstanceOf(AbortSignal);
    expect(JSON.stringify(headers)).not.toContain(SECRET);
    expect(body).not.toContain(SECRET);
    expect(LEAD_WEBHOOK_TIMEOUT_MS).toBe(5000);
  });

  it("sends no signature without a secret", async () => {
    vi.stubEnv("LEAD_WEBHOOK_URL", "https://h.example.com/hook");
    await sendLeadWebhook("audit-lead", { email: "a@example.com" });
    const [target, init] = fetchMock.mock.calls[0];
    expect(target).toBe("https://h.example.com/hook");
    expect((init.headers as Record<string, string>)[LEAD_WEBHOOK_SIGNATURE_HEADER]).toBeUndefined();
  });

  it("returns false on non-2xx, on a JSON ok:false answer, on network errors and timeouts; never logs URL or secret", async () => {
    vi.stubEnv("LEAD_WEBHOOK_URL", URL_WITH_TOKEN);
    vi.stubEnv("LEAD_WEBHOOK_SECRET", SECRET);
    fetchMock.mockResolvedValueOnce(new Response("no", { status: 500 }));
    await expect(sendLeadWebhook("contact", {})).resolves.toBe(false);
    fetchMock.mockResolvedValueOnce(
      new Response('{"ok":false,"reason":"bad signature"}', { status: 200, headers: { "content-type": "application/json" } }),
    );
    await expect(sendLeadWebhook("contact", {})).resolves.toBe(false);
    fetchMock.mockRejectedValueOnce(new TypeError("fetch failed"));
    await expect(sendLeadWebhook("contact", {})).resolves.toBe(false);
    fetchMock.mockRejectedValueOnce(Object.assign(new Error("timeout"), { name: "TimeoutError" }));
    await expect(sendLeadWebhook("contact", {})).resolves.toBe(false);
    expect(errors.mock.calls.map((c) => String(c[0])).join("\n")).toContain("timed out after 5 s");
    expect(logged()).not.toContain("url-token-never-logged");
    expect(logged()).not.toContain(SECRET);
  });

  it("treats a JSON ok:true or a non-JSON 2xx body as accepted", async () => {
    vi.stubEnv("LEAD_WEBHOOK_URL", URL_WITH_TOKEN);
    fetchMock.mockResolvedValueOnce(new Response('{"ok":true}', { status: 200, headers: { "content-type": "application/json" } }));
    await expect(sendLeadWebhook("contact", {})).resolves.toBe(true);
    fetchMock.mockResolvedValueOnce(new Response("<html>", { status: 200, headers: { "content-type": "text/html" } }));
    await expect(sendLeadWebhook("contact", {})).resolves.toBe(true);
  });
});
