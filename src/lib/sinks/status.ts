import "server-only";
import { getServerEnv } from "@/lib/security/env";
import { isLeadWebhookConfigured } from "./webhook";

/** Which lead delivery sinks are configured (names only, never values). Shown on /admin. */
export interface LeadSinkStatus {
  db: boolean;
  /** Resend key AND a recipient: without both, notifications only reach the runtime log */
  email: boolean;
  webhook: boolean;
}

export function getLeadSinkStatus(): LeadSinkStatus {
  const env = getServerEnv();
  return {
    db: env.DATABASE_URL !== undefined,
    email: env.RESEND_API_KEY !== undefined && env.CONTACT_NOTIFY_EMAIL !== undefined,
    webhook: isLeadWebhookConfigured(),
  };
}

export const hasAnyLeadSink = (s: LeadSinkStatus): boolean => s.db || s.email || s.webhook;
