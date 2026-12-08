import "server-only";
import type { VisibilityResult } from "./types";

/**
 * Per-instance memory cache of results by (registrable domain, lower-cased query), 6 h TTL.
 * Best effort like the memory rate limiter: each serverless instance has its own map.
 */

const TTL_MS = 6 * 60 * 60 * 1000;
const MAX_ENTRIES = 500;

const store = new Map<string, { at: number; value: VisibilityResult }>();

export function visibilityCacheKey(domain: string, query: string): string {
  return `${domain}|${query.toLowerCase()}`;
}

export function getCachedVisibility(key: string, now = Date.now()): VisibilityResult | null {
  const hit = store.get(key);
  if (!hit) return null;
  if (now - hit.at > TTL_MS) {
    store.delete(key);
    return null;
  }
  return hit.value;
}

export function setCachedVisibility(key: string, value: VisibilityResult, now = Date.now()): void {
  store.delete(key);
  while (store.size >= MAX_ENTRIES) {
    const oldest = store.keys().next();
    if (oldest.done) break;
    store.delete(oldest.value);
  }
  store.set(key, { at: now, value });
}

/** Test helper. */
export function resetVisibilityCache(): void {
  store.clear();
}
