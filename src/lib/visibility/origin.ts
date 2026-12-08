import "server-only";

/**
 * Same-origin guard for a browser-only JSON endpoint: refuses requests a browser marks as
 * cross-site, and any Origin header that is not this host (or NEXT_PUBLIC_SITE_URL).
 * Requests without Origin (server-to-server, curl) still need JSON and are rate limited.
 */
export function isSameOriginRequest(request: Request): boolean {
  if (request.headers.get("sec-fetch-site") === "cross-site") return false;
  const origin = request.headers.get("origin");
  if (!origin) return true;
  let originHost: string;
  try {
    originHost = new URL(origin).host.toLowerCase();
  } catch {
    return false;
  }
  const allowed = new Set<string>();
  const hostHeader = request.headers.get("host");
  if (hostHeader) allowed.add(hostHeader.toLowerCase());
  try {
    allowed.add(new URL(request.url).host.toLowerCase());
  } catch {
    /* ignore */
  }
  const site = process.env.NEXT_PUBLIC_SITE_URL;
  if (site) {
    try {
      allowed.add(new URL(site).host.toLowerCase());
    } catch {
      /* ignore */
    }
  }
  return allowed.has(originHost);
}
