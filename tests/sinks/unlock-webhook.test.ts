import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/** The audit email gate sends each lead to the webhook after the response. */

const insertLead = vi.fn<() => Promise<string | null>>();
const pendingAfter: (() => unknown)[] = [];

vi.mock("@/lib/db/leads", () => ({ insertLead: () => insertLead() }));
vi.mock("next/server", () => ({ after: (fn: () => unknown) => void pendingAfter.push(fn) }));

import { POST } from "@/app/api/audit/unlock/route";
import { seal } from "@/lib/security/seal";

const HOOK = "https://hooks.example.com/exec";
let fetchMock: ReturnType<typeof vi.fn<(url: string, init: RequestInit) => Promise<Response>>>;

const audit = {
  id: "3f1c2b8e-0000-4000-8000-000000000001",
  version: 1,
  requestedUrl: "https://acme.example.com",
  finalUrl: "https://acme.example.com/",
  hostname: "acme.example.com",
  scores: { overall: 72, seo: 80, geo: 64, performance: null },
  issues: [{ id: "a" }, { id: "b" }],
};

function request(): Request {
  return new Request("https://noticr.test/api/audit/unlock", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": "198.51.100.9", "user-agent": "SecretUA/1.0" },
    body: JSON.stringify({ sealed: seal(audit), email: "Owner@Example.com", consent: true }),
  });
}

beforeEach(() => {
  for (const k of ["DATABASE_URL", "RESEND_API_KEY", "CONTACT_NOTIFY_EMAIL", "LEAD_WEBHOOK_URL", "LEAD_WEBHOOK_SECRET"]) vi.stubEnv(k, "");
  vi.stubEnv("AUDIT_SEAL_SECRET", "x".repeat(48));
  vi.spyOn(console, "info").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
  fetchMock = vi.fn(async () => new Response("ok", { status: 200 }));
  vi.stubGlobal("fetch", fetchMock);
  insertLead.mockReset().mockResolvedValue(null);
  pendingAfter.length = 0;
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("POST /api/audit/unlock lead webhook", () => {
  it("returns the report first, then posts an audit-lead without IP or user agent", async () => {
    vi.stubEnv("LEAD_WEBHOOK_URL", HOOK);
    const res = await POST(request());
    expect(res.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
    while (pendingAfter.length) await pendingAfter.shift()!();
    const calls = fetchMock.mock.calls.filter(([url]) => String(url).startsWith(HOOK));
    expect(calls).toHaveLength(1);
    const raw = String(calls[0][1].body);
    expect(JSON.parse(raw)).toMatchObject({
      type: "audit-lead",
      email: "owner@example.com",
      url: "https://acme.example.com/",
      hostname: "acme.example.com",
      auditId: audit.id,
      overallScore: 72,
      performanceScore: null,
      issueCount: 2,
      consent: true,
      storedInDatabase: false,
    });
    expect(raw).not.toContain("198.51.100.9");
    expect(raw).not.toContain("SecretUA");
  });

  it("does not call any webhook when unconfigured", async () => {
    await POST(request());
    while (pendingAfter.length) await pendingAfter.shift()!();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
