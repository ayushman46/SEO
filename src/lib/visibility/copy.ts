import type { VisibilityResult } from "./types";

/** Client-safe copy helpers for the visibility check (no server imports). */

export function visibilityHeadline(result: Pick<VisibilityResult, "query" | "position">): string {
  const q = `“${result.query}”`;
  if (result.position === null) return `You're not on the first page for ${q}`;
  if (result.position > 10)
    return `You're not on the first page for ${q} (you're #${result.position})`;
  return `You're #${result.position} for ${q}`;
}

export function formatCheckedDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "today";
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(d);
}

export function sourceLabel(iso: string): string {
  return `Results from the Brave Search index, checked ${formatCheckedDate(iso)}. AI assistants such as ChatGPT draw on web search indexes; this is a search result, not an AI answer.`;
}
