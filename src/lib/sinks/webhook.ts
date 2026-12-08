import "server-only";
import { createHmac } from "node:crypto";
import { z } from "zod";

/**
 * Optional lead webhook sink (docs/LEAD_WEBHOOK.md). When LEAD_WEBHOOK_URL is set, every contact
 * message, order and audit email-gate lead is POSTed as JSON to that https URL, so submissions
 * survive without DATABASE_URL or Resend (e.g. into a Google Sheet via Apps Script).
 *
 * - https only; any other value is treated as unset and reported once by NAME, never by value.
 * - LEAD_WEBHOOK_SECRET (optional): `X-Noticr-Signature` = HMAC-SHA256 hex of the exact raw body.
 *   The same signature is also sent as the `noticr_sig` query parameter, because Google Apps
 *   Script's doPost cannot read request headers. A signature is not a secret.
 * - 5 s timeout, never throws, never logs the URL, the secret or the payload.
 * - Privacy: no IP address (raw or hashed) and no user agent is ever sent.
 */

export const LEAD_WEBHOOK_TIMEOUT_MS = 5_000;
export const LEAD_WEBHOOK_SIGNATURE_HEADER = "X-Noticr-Signature";
export const LEAD_WEBHOOK_SIGNATURE_PARAM = "noticr_sig";

export type LeadWebhookType = "contact" | "order" | "audit-lead";

export interface LeadWebhookConfig {
  url: string;
  secret: string | null;
}

const urlSchema = z
  .string()
  .trim()
  .max(2048)
  .refine((value) => {
    try {
      const u = new URL(value);
      return u.protocol === "https:" && u.hostname.length > 0 && u.username === "" && u.password === "";
    } catch {
      return false;
    }
  });

const warned = new Set<string>();
function warnOnce(key: string, message: string): void {
  if (warned.has(key)) return;
  warned.add(key);
  console.warn(message);
}

/** Reads LEAD_WEBHOOK_URL / LEAD_WEBHOOK_SECRET on every call (cheap; tests and runtime changes apply). */
export function getLeadWebhookConfig(
  env: Record<string, string | undefined> = process.env,
): LeadWebhookConfig | null {
  const rawUrl = env.LEAD_WEBHOOK_URL?.trim() ?? "";
  if (rawUrl === "") return null;
  const parsed = urlSchema.safeParse(rawUrl);
  if (!parsed.success) {
    warnOnce("url", "[env] LEAD_WEBHOOK_URL is set but is not an https:// URL (without user:password); ignoring it.");
    return null;
  }
  const secret = env.LEAD_WEBHOOK_SECRET?.trim() ?? "";
  return { url: parsed.data, secret: secret === "" ? null : secret };
}

export const isLeadWebhookConfigured = (env?: Record<string, string | undefined>): boolean =>
  getLeadWebhookConfig(env) !== null;

/** Lowercase hex HMAC-SHA256 of the raw body (UTF-8). */
export function signLeadWebhookBody(body: string, secret: string): string {
  return createHmac("sha256", secret).update(body, "utf8").digest("hex");
}

/** Fields that must never leave the server through the webhook, whatever a caller passes. */
const FORBIDDEN_KEYS = new Set(["ip", "ipHash", "ip_hash", "userAgent", "user_agent"]);

/** Builds the exact JSON body: `{ type, submittedAt, ...fields }`, privacy keys dropped. */
export function buildLeadWebhookBody(
  type: LeadWebhookType,
  fields: Record<string, unknown>,
  now: Date = new Date(),
): string {
  const clean: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(fields)) {
    if (FORBIDDEN_KEYS.has(key) || key === "type" || key === "submittedAt") continue;
    if (value === undefined) continue;
    clean[key] = value;
  }
  return JSON.stringify({ type, submittedAt: now.toISOString(), ...clean });
}

/**
 * POSTs one submission to the webhook. Resolves to true only when the endpoint answered 2xx and
 * did not answer a JSON body with `ok: false` (the Apps Script in docs/LEAD_WEBHOOK.md answers
 * `{"ok":false}` for a bad signature). False when unconfigured or on any failure. Never throws.
 */
export async function sendLeadWebhook(
  type: LeadWebhookType,
  fields: Record<string, unknown>,
  options: { env?: Record<string, string | undefined>; now?: Date } = {},
): Promise<boolean> {
  const config = getLeadWebhookConfig(options.env);
  if (!config) return false;

  const body = buildLeadWebhookBody(type, fields, options.now);
  const headers: Record<string, string> = {
    "Content-Type": "application/json; charset=utf-8",
    "User-Agent": "noticr-lead-webhook/1.0",
  };
  let target = config.url;
  if (config.secret) {
    const signature = signLeadWebhookBody(body, config.secret);
    headers[LEAD_WEBHOOK_SIGNATURE_HEADER] = signature;
    const u = new URL(config.url);
    u.searchParams.set(LEAD_WEBHOOK_SIGNATURE_PARAM, signature);
    target = u.toString();
  }

  try {
    // Redirects are followed: Apps Script web apps run doPost, then 302 to a GET that returns the
    // script's output. A followed 302/303 is a GET without the body, so the payload goes nowhere else.
    const response = await fetch(target, {
      method: "POST",
      headers,
      body,
      signal: AbortSignal.timeout(LEAD_WEBHOOK_TIMEOUT_MS),
      cache: "no-store",
    });
    if (!response.ok) {
      console.error(`[sinks/webhook] ${type} not accepted: HTTP ${response.status}`);
      return false;
    }
    const contentType = response.headers.get("content-type") ?? "";
    if (contentType.includes("json")) {
      const text = (await response.text()).slice(0, 4096);
      try {
        const answer = JSON.parse(text) as unknown;
        if (typeof answer === "object" && answer !== null && (answer as { ok?: unknown }).ok === false) {
          console.error(`[sinks/webhook] ${type} rejected by the endpoint (it answered ok:false; check LEAD_WEBHOOK_SECRET)`);
          return false;
        }
      } catch {
        // a non-JSON 2xx body still counts as accepted
      }
    }
    return true;
  } catch (error) {
    const reason =
      error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError")
        ? `timed out after ${LEAD_WEBHOOK_TIMEOUT_MS / 1000} s`
        : "network error";
    // never log the URL (it can carry a token) or the payload
    console.error(`[sinks/webhook] ${type} not delivered: ${reason}`);
    return false;
  }
}
