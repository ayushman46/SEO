import Link from "next/link";
import type { CSSProperties } from "react";
import { home } from "@/content/home";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { severityLabel } from "@/components/ui/IssueRow";
import { ScoreRing } from "@/components/ui/ScoreRing";

/** Stagger helper for the `.rise` entrance (globals.css); no motion under reduced motion. */
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * The hero's one showpiece: an invented AI answer that leaves "your clinic" out,
 * beside what the free audit reports about the same site. Rows arrive one after
 * another on load (CSS only). It is an illustration and says so; the copy lives
 * in `home.showcase`.
 */
export function HeroShowcase() {
  const s = home.showcase;
  return (
    <Container className="mt-14 sm:mt-16">
      <figure className="mx-auto max-w-5xl">
        <div className="grid gap-3 rounded-panel bg-white p-3 shadow-float lg:grid-cols-2">
          {/* the problem */}
          <div className="rounded-card bg-paper p-5 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <p className="text-kicker font-semibold text-muted uppercase">{s.askLabel}</p>
              <Badge tone="outline">{s.note}</Badge>
            </div>
            <p
              className="rise mt-6 ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-ink px-4 py-2.5 text-[0.9375rem] leading-snug text-white"
              style={d(200)}
            >
              {s.question}
            </p>
            <div className="mt-5 rounded-2xl rounded-bl-md bg-white p-4 shadow-paper sm:p-5">
              <p className="rise text-[0.9375rem] text-ink-2" style={d(700)}>
                {s.answerLead}
              </p>
              <ol className="mt-3 space-y-2.5">
                {s.picks.map((pick, i) => (
                  <li key={pick.name} className="rise flex items-baseline gap-3" style={d(950 + i * 220)}>
                    <span aria-hidden className="w-4 shrink-0 text-sm text-faint tabular-nums">
                      {i + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.9375rem] font-semibold text-ink">{pick.name}</span>
                      <span className="block text-[0.8125rem] text-muted">{pick.meta}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <p
                className="rise mt-4 flex items-center justify-between gap-3 rounded-control border border-dashed border-critical/40 bg-critical-soft/50 px-3.5 py-2.5"
                style={d(1750)}
              >
                <span className="text-[0.9375rem] font-semibold text-ink">{s.missing.name}</span>
                <span className="text-[0.8125rem] font-semibold text-critical">{s.missing.status}</span>
              </p>
            </div>
          </div>

          {/* the product */}
          <div className="flex flex-col rounded-card p-5 shadow-paper sm:p-7">
            <p className="text-kicker font-semibold text-muted uppercase">{s.auditLabel}</p>
            <div className="rise mt-6 flex items-center gap-5" style={d(2100)}>
              <ScoreRing value={s.score} label="Overall" size={92} stroke={8} />
              <div className="min-w-0">
                <p className="truncate font-medium text-ink">{s.host}</p>
                <p className="mt-0.5 text-sm text-muted">{s.findings.length} fixes would lift this score the most</p>
              </div>
            </div>
            <ul className="mt-6 border-t border-line">
              {s.findings.map((f, i) => (
                <li
                  key={f.title}
                  className="rise flex items-center gap-3 border-b border-line py-3.5"
                  style={d(2350 + i * 220)}
                >
                  <Badge tone={f.severity}>{severityLabel[f.severity]}</Badge>
                  <span className="min-w-0 flex-1 text-[0.9375rem] leading-snug font-medium text-pretty text-ink">
                    {f.title}
                  </span>
                  <span className="shrink-0 text-[0.8125rem] font-semibold text-pass tabular-nums">{f.gain}</span>
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-5">
              <Link
                href={s.cta.href}
                className="inline-flex items-center gap-1.5 rounded-sm text-[0.9375rem] font-medium text-accent-ink underline decoration-accent-ink/30 underline-offset-[5px] hover:decoration-accent-ink"
              >
                {s.cta.label}
                <Icon name="arrow-right" size={16} />
              </Link>
            </p>
          </div>
        </div>
      </figure>

      <dl className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-x-6 gap-y-8 sm:mt-16 lg:grid-cols-4">
        {home.facts.map((fact) => (
          <div key={fact.label} className="flex flex-col-reverse border-t border-ink pt-4">
            <dt className="mt-2 text-sm leading-snug text-pretty text-muted">{fact.label}</dt>
            <dd className="font-serif text-display-md text-ink tabular-nums">{fact.figure}</dd>
          </div>
        ))}
      </dl>
    </Container>
  );
}
