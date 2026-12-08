import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LeadDeliveryStatus } from "@/app/admin/LeadDeliveryStatus";
import { getLeadSinkStatus, hasAnyLeadSink } from "@/lib/sinks/status";

beforeEach(() => {
  for (const k of ["DATABASE_URL", "RESEND_API_KEY", "CONTACT_NOTIFY_EMAIL", "LEAD_WEBHOOK_URL"]) vi.stubEnv(k, "");
  vi.spyOn(console, "warn").mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

const render = () => renderToStaticMarkup(createElement(LeadDeliveryStatus, { status: getLeadSinkStatus() }));

describe("lead sink status", () => {
  it("none configured: red alert", () => {
    expect(getLeadSinkStatus()).toEqual({ db: false, email: false, webhook: false });
    expect(hasAnyLeadSink(getLeadSinkStatus())).toBe(false);
    const html = render();
    expect(html).toContain('role="alert"');
    expect(html).toContain("text-critical");
    expect(html).toContain("no sink configured");
  });

  it("email needs both the key and a recipient; http webhook does not count", () => {
    vi.stubEnv("RESEND_API_KEY", "re_x");
    vi.stubEnv("LEAD_WEBHOOK_URL", "http://insecure.example.com");
    expect(getLeadSinkStatus()).toEqual({ db: false, email: false, webhook: false });
  });

  it("lists configured sinks without values", () => {
    vi.stubEnv("DATABASE_URL", "postgres://u:pw-secret@db.example.com/x");
    vi.stubEnv("LEAD_WEBHOOK_URL", "https://hooks.example.com/exec?token=tok-secret");
    const html = render();
    expect(html).toContain("Lead delivery:");
    expect(html).toContain("Database / Webhook");
    expect(html).toContain("not configured: Email (Resend)");
    expect(html).not.toContain("role=\"alert\"");
    expect(html).not.toMatch(/pw-secret|tok-secret/);
  });
});
