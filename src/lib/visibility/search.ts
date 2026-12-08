import "server-only";
import { classifyDomain, cleanTitle, registrableDomain, sanitizeQuery } from "./domain";
import type { VisibilityCompetitor, VisibilityResult } from "./types";

/**
 * "Who shows up instead of you": one Brave Search web query (India, 20 results), with the
 * visitor's own registrable domain located and the other domains listed.
 * The feature is off (VisibilityError "disabled") without BRAVE_SEARCH_API_KEY.
 */

const BRAVE_ENDPOINT = "https://api.search.brave.com/res/v1/web/search";
const TIMEOUT_MS = 8_000;
const MAX_COMPETITORS = 10;
const MAX_RESPONSE_BYTES = 2 * 1024 * 1024;

export type VisibilityErrorCode = "disabled" | "invalid_input" | "timeout" | "upstream";

export class VisibilityError extends Error {
  constructor(
    public readonly code: VisibilityErrorCode,
    message: string,
  ) {
    super(message);
    this.name = "VisibilityError";
  }
}

/** The Brave key, or null when unset/blank. Read on every call so env changes (and tests) apply. */
export function braveApiKey(): string | null {
  const key = (process.env.BRAVE_SEARCH_API_KEY ?? "").trim();
  return key === "" ? null : key;
}

export function isVisibilityEnabled(): boolean {
  return braveApiKey() !== null;
}

interface BraveWebResult {
  title?: unknown;
  url?: unknown;
}

/** Reads `web.results` defensively: anything malformed is skipped, never thrown. */
export function parseBraveResults(body: unknown): { title: string; url: string; domain: string }[] {
  const results = (body as { web?: { results?: unknown } } | null)?.web?.results;
  if (!Array.isArray(results)) return [];
  const out: { title: string; url: string; domain: string }[] = [];
  for (const item of results as BraveWebResult[]) {
    if (!item || typeof item.url !== "string" || item.url.length > 2048) continue;
    let parsed: URL;
    try {
      parsed = new URL(item.url);
    } catch {
      continue;
    }
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") continue;
    const domain = registrableDomain(parsed.hostname);
    if (!domain) continue;
    const title = typeof item.title === "string" ? cleanTitle(item.title) : "";
    out.push({ title: title || domain, url: parsed.toString(), domain });
  }
  return out;
}

/** Pure: turns parsed results into the visibility answer for `siteDomain`. */
export function buildVisibility(
  query: string,
  siteDomain: string,
  results: { title: string; url: string; domain: string }[],
  checkedAt: Date = new Date(),
): VisibilityResult {
  let position: number | null = null;
  const competitors: VisibilityCompetitor[] = [];
  const seen = new Set<string>();
  results.forEach((r, i) => {
    const rank = i + 1;
    if (r.domain === siteDomain) {
      if (position === null) position = rank;
      return;
    }
    // one row per domain: a directory with three listings is still one competitor
    if (seen.has(r.domain) || competitors.length >= MAX_COMPETITORS) return;
    seen.add(r.domain);
    competitors.push({
      title: r.title,
      domain: r.domain,
      url: r.url,
      position: rank,
      kind: classifyDomain(r.domain),
    });
  });
  return {
    query,
    checkedAt: checkedAt.toISOString(),
    found: position !== null,
    position,
    competitors,
  };
}

export interface CheckVisibilityInput {
  siteUrl: string;
  query: string;
}

/**
 * Runs the search. Throws VisibilityError: "disabled" (no key), "invalid_input" (bad site/query),
 * "timeout" (8 s), "upstream" (non-2xx, network or unreadable body).
 */
export async function checkVisibility(
  input: CheckVisibilityInput,
  opts: { signal?: AbortSignal; fetchImpl?: typeof fetch } = {},
): Promise<VisibilityResult> {
  const key = braveApiKey();
  if (!key) throw new VisibilityError("disabled", "The visibility check is not configured.");

  const query = sanitizeQuery(input.query);
  if (!query)
    throw new VisibilityError("invalid_input", "Enter a search phrase of 3 to 80 characters.");
  const siteDomain = registrableDomain(input.siteUrl);
  if (!siteDomain)
    throw new VisibilityError("invalid_input", "That doesn't look like a valid website address.");

  const url = new URL(BRAVE_ENDPOINT);
  url.searchParams.set("q", query);
  url.searchParams.set("country", "IN");
  url.searchParams.set("count", "20");

  const timeout = AbortSignal.timeout(TIMEOUT_MS);
  const signal = opts.signal ? AbortSignal.any([opts.signal, timeout]) : timeout;
  const doFetch = opts.fetchImpl ?? fetch;

  let body: unknown;
  try {
    const res = await doFetch(url, {
      method: "GET",
      headers: { Accept: "application/json", "X-Subscription-Token": key },
      signal,
      cache: "no-store",
    });
    if (!res.ok) {
      throw new VisibilityError("upstream", `Search provider answered HTTP ${res.status}.`);
    }
    const text = await res.text();
    if (text.length > MAX_RESPONSE_BYTES)
      throw new VisibilityError("upstream", "Search response too large.");
    body = JSON.parse(text) as unknown;
  } catch (error) {
    if (error instanceof VisibilityError) throw error;
    if (timeout.aborted) throw new VisibilityError("timeout", "The search took too long.");
    throw new VisibilityError("upstream", "The search could not be completed.");
  }

  return buildVisibility(query, siteDomain, parseBraveResults(body));
}
