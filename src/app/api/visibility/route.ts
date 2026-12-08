import { connection } from "next/server";
import { z } from "zod";
import { AuditError } from "@/lib/audit/types";
import { normalizeAuditUrl } from "@/lib/audit/url";
import { jsonError, jsonOk, readJsonBody } from "@/lib/security/http";
import { rateLimitByIp } from "@/lib/security/rate-limit";
import { getClientIp } from "@/lib/security/request";
import {
  QUERY_MAX,
  VisibilityError,
  checkVisibility,
  getCachedVisibility,
  isVisibilityEnabled,
  registrableDomain,
  sanitizeQuery,
  setCachedVisibility,
  visibilityCacheKey,
} from "@/lib/visibility";
import { isSameOriginRequest } from "@/lib/visibility/origin";

/*
 * "Who shows up instead of you" (Brave Search). POST {url, query} -> VisibilityResult.
 * GET is the capability probe the client calls before rendering: 200 {enabled:true} or 404.
 * Without BRAVE_SEARCH_API_KEY both answer 404 so the feature does not advertise itself.
 */
export const maxDuration = 20;

const MAX_BODY_BYTES = 2 * 1024;
const RATE_LIMIT = { limit: 5, windowSec: 60 * 60 } as const;

const bodySchema = z.object({
  url: z.string().trim().min(1).max(2048),
  query: z.string().max(QUERY_MAX * 4),
});

function disabled(): Response {
  return jsonError(404, "not_found", "Not found.");
}

export async function GET(): Promise<Response> {
  await connection(); // request time: the key is read at runtime, never baked into a prerender
  return isVisibilityEnabled() ? jsonOk({ enabled: true }) : disabled();
}

export async function POST(request: Request): Promise<Response> {
  if (!isVisibilityEnabled()) return disabled();
  if (!isSameOriginRequest(request)) {
    return jsonError(403, "forbidden", "This endpoint only accepts requests from this site.");
  }

  const body = await readJsonBody(request, MAX_BODY_BYTES);
  if (!body.ok) return body.response;

  const parsed = bodySchema.safeParse(body.value);
  if (!parsed.success) {
    return jsonError(400, "invalid_input", "Send a website address and a search phrase.");
  }
  const query = sanitizeQuery(parsed.data.query);
  if (!query) {
    return jsonError(
      400,
      "invalid_query",
      "Enter a search phrase of 3 to 80 characters, like “best homestay in Munnar”.",
    );
  }

  let siteUrl: string;
  try {
    siteUrl = normalizeAuditUrl(parsed.data.url);
  } catch (error) {
    const message =
      error instanceof AuditError || (error instanceof Error && error.name === "AuditError")
        ? error.message
        : "That doesn't look like a valid website address.";
    return jsonError(400, "invalid_url", message);
  }
  const domain = registrableDomain(siteUrl);
  if (!domain)
    return jsonError(400, "invalid_url", "That doesn't look like a valid website address.");

  // Cached answers are free: they cost the provider nothing, so they do not spend the visitor's quota.
  const cacheKey = visibilityCacheKey(domain, query);
  const cached = getCachedVisibility(cacheKey);
  if (cached) return jsonOk({ result: cached, cached: true });

  const limited = await rateLimitByIp("visibility", getClientIp(request.headers), RATE_LIMIT);
  if (!limited.ok) {
    return jsonError(
      429,
      "rate_limited",
      `You've run ${limited.limit} search checks in the last hour. Please try again later.`,
      { retryAfter: limited.retryAfter },
    );
  }

  try {
    const result = await checkVisibility({ siteUrl, query }, { signal: request.signal });
    setCachedVisibility(cacheKey, result);
    return jsonOk({ result, cached: false });
  } catch (error) {
    if (error instanceof VisibilityError) {
      switch (error.code) {
        case "disabled":
          return disabled();
        case "invalid_input":
          return jsonError(400, "invalid_input", error.message);
        case "timeout":
          return jsonError(
            504,
            "timeout",
            "The search took too long. Please try again in a moment.",
          );
        default:
          console.error(`[api/visibility] ${error.message}`);
          return jsonError(
            502,
            "upstream_error",
            "We couldn't run that search right now. Please try again later.",
          );
      }
    }
    if (request.signal.aborted)
      return jsonError(499, "client_closed_request", "The request was cancelled.");
    console.error(
      `[api/visibility] unexpected failure: ${error instanceof Error ? error.message : "unknown error"}`,
    );
    return jsonError(500, "internal_error", "Something went wrong. Please try again.");
  }
}
