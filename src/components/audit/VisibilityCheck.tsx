"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { cx } from "@/components/ui/cx";
import { sourceLabel, visibilityHeadline } from "@/lib/visibility/copy";
import {
  QUERY_MAX,
  QUERY_MIN,
  type VisibilityCompetitor,
  type VisibilityResult,
} from "@/lib/visibility/types";
import { safeHref } from "./format";

const ENDPOINT = "/api/visibility";
const CLIENT_TIMEOUT_MS = 15_000;
const CTA_HREF = "/contact?service=local-ai-setup";

type State =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "done"; result: VisibilityResult };

/**
 * "Who shows up instead of you": the visitor types the search a customer would run, we show where
 * their site ranks in the Brave Search index (India) and who appears instead.
 * Renders nothing until GET /api/visibility confirms the feature is configured (404 = disabled).
 */
export function VisibilityCheck({ siteUrl, className }: { siteUrl: string; className?: string }) {
  const [enabled, setEnabled] = useState(false);
  const [query, setQuery] = useState("");
  const [state, setState] = useState<State>({ status: "idle" });
  const abortRef = useRef<AbortController | null>(null);
  const uid = useId();

  useEffect(() => {
    const controller = new AbortController();
    fetch(ENDPOINT, { method: "GET", signal: controller.signal, cache: "no-store" })
      .then((res) => {
        if (res.ok) setEnabled(true);
      })
      .catch(() => {});
    return () => {
      controller.abort();
      abortRef.current?.abort();
    };
  }, []);

  if (!enabled) return null;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = query.trim().replace(/\s+/g, " ");
    if (q.length < QUERY_MIN || q.length > QUERY_MAX) {
      setState({
        status: "error",
        message: `Enter a search phrase of ${QUERY_MIN} to ${QUERY_MAX} characters.`,
      });
      return;
    }
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const timer = setTimeout(() => controller.abort(), CLIENT_TIMEOUT_MS);
    setState({ status: "loading" });
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ url: siteUrl, query: q }),
        signal: controller.signal,
      });
      const body = (await res.json().catch(() => null)) as {
        result?: VisibilityResult;
        error?: { message?: unknown };
      } | null;
      if (res.ok && body?.result) {
        setState({ status: "done", result: body.result });
      } else if (res.status === 404) {
        setEnabled(false);
      } else {
        const message =
          typeof body?.error?.message === "string" && body.error.message.length <= 300
            ? body.error.message
            : "We couldn't run that search right now. Please try again later.";
        setState({ status: "error", message });
      }
    } catch {
      if (abortRef.current === controller) {
        setState({
          status: "error",
          message: "The search took too long. Please try again in a moment.",
        });
      }
    } finally {
      clearTimeout(timer);
    }
  }

  const headingId = `${uid}-h`;
  const inputId = `${uid}-q`;
  const statusId = `${uid}-status`;

  return (
    <section
      aria-labelledby={headingId}
      className={cx(
        "rounded-panel bg-white p-6 shadow-paper ring-1 ring-ink/[0.04] sm:p-9",
        className,
      )}
    >
      <h3 id={headingId} className="font-serif text-display-sm text-ink">
        Who shows up instead of you
      </h3>
      <form onSubmit={onSubmit} className="mt-5" noValidate>
        <label htmlFor={inputId} className="block text-[0.9375rem] font-medium text-ink">
          What would a customer search to find a business like yours?
        </label>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <Input
            id={inputId}
            name="query"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="best homestay in Munnar"
            minLength={QUERY_MIN}
            maxLength={QUERY_MAX}
            autoComplete="off"
            enterKeyHint="search"
            aria-describedby={statusId}
            invalid={state.status === "error"}
          />
          <Button type="submit" disabled={state.status === "loading"} className="shrink-0">
            {state.status === "loading" ? "Searching…" : "Check this search"}
          </Button>
        </div>
      </form>

      <div id={statusId} aria-live="polite" className="mt-5">
        {state.status === "error" ? <p className="text-sm text-critical">{state.message}</p> : null}
        {state.status === "done" ? <VisibilityAnswer result={state.result} /> : null}
      </div>
    </section>
  );
}

function VisibilityAnswer({ result }: { result: VisibilityResult }) {
  const businesses = result.competitors.filter((c) => c.kind === "business");
  const directories = result.competitors.filter((c) => c.kind === "directory");
  const onFirstPage = result.position !== null && result.position <= 10;

  return (
    <div>
      <p className={cx("font-serif text-xl leading-snug", onFirstPage ? "text-pass" : "text-ink")}>
        {visibilityHeadline(result)}
      </p>

      {result.competitors.length > 0 ? (
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          <CompetitorList
            title="Businesses that appear instead"
            items={businesses}
            empty="No other businesses in the top results."
          />
          <CompetitorList
            title="Directories and platforms"
            items={directories}
            empty="No directories in the top results."
          />
        </div>
      ) : (
        <p className="mt-4 text-[0.9375rem] text-muted">
          No other sites came back for this search.
        </p>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-prose text-xs leading-relaxed text-muted">
          {sourceLabel(result.checkedAt)}
        </p>
        <Button href={CTA_HREF} icon="arrow-right" className="shrink-0">
          Get found for this search
        </Button>
      </div>
    </div>
  );
}

function CompetitorList({
  title,
  items,
  empty,
}: {
  title: string;
  items: VisibilityCompetitor[];
  empty: string;
}) {
  return (
    <div className="min-w-0">
      <h4 className="text-kicker font-semibold text-muted uppercase">{title}</h4>
      {items.length > 0 ? (
        <ol className="mt-3 space-y-2.5">
          {items.map((c) => {
            const href = safeHref(c.url);
            return (
              <li key={c.domain} className="flex items-baseline gap-3 text-[0.9375rem]">
                <span className="w-8 shrink-0 text-right text-sm text-muted tabular-nums">
                  #{c.position}
                </span>
                <span className="min-w-0">
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="block truncate rounded-sm text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-ink"
                    >
                      {c.title}
                    </a>
                  ) : (
                    <span className="block truncate text-ink">{c.title}</span>
                  )}
                  <span className="block truncate text-xs text-muted">{c.domain}</span>
                </span>
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="mt-3 text-sm text-muted">{empty}</p>
      )}
    </div>
  );
}
