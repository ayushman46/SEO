import { hasAnyLeadSink, type LeadSinkStatus } from "@/lib/sinks/status";

const SINKS = [
  ["db", "Database"],
  ["email", "Email (Resend)"],
  ["webhook", "Webhook"],
] as const;

/** /admin "Lead delivery" status line: which sinks are configured (names only, never values). */
export function LeadDeliveryStatus({ status }: { status: LeadSinkStatus }) {
  if (!hasAnyLeadSink(status)) {
    return (
      <p role="alert" className="mt-6 rounded border border-critical p-4 text-sm font-medium text-critical">
        <strong>Lead delivery: no sink configured.</strong> Contact messages, orders and audit leads are only written
        to the server log and will be lost. Set <code>LEAD_WEBHOOK_URL</code> (see docs/LEAD_WEBHOOK.md),{" "}
        <code>RESEND_API_KEY</code> + <code>CONTACT_NOTIFY_EMAIL</code>, or <code>DATABASE_URL</code>.
      </p>
    );
  }
  const on = SINKS.filter(([key]) => status[key]).map(([, label]) => label);
  const off = SINKS.filter(([key]) => !status[key]).map(([, label]) => label);
  return (
    <p role="status" className="mt-6 text-sm">
      <strong>Lead delivery:</strong> {on.join(" / ")}
      {off.length > 0 ? <span className="opacity-70"> (not configured: {off.join(", ")})</span> : null}
    </p>
  );
}
