import type { ReactNode } from "react";
import { home, homeFaqHeading } from "@/content/home";
import { nightHome } from "@/content/night-home";
import { pricingTiers } from "@/content/pricing";
import { sampleReportLinks } from "@/content/sample-report";
import { enginesDisclaimer, enginesHeading, site } from "@/content/site";
import { PriceList } from "@/components/pages/PriceList";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cx } from "@/components/ui/cx";
import { EngineStrip } from "@/components/ui/EngineStrip";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AuditUrlForm } from "./AuditUrlForm";
import { emphasize } from "./emphasize";
import { HeroScene } from "./HeroScene";
import { sampleReport } from "./sample-report-data";

/*
 * The night home. One big drawing under the headline, and calm around it: one ground colour,
 * thin lines instead of cards, no icons or kickers, and coral text only on one word.
 */

function Section({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className={cx("py-16 sm:py-24", className)}>
      <Container>{children}</Container>
    </section>
  );
}

/** The page's one heading style: centred serif, with an optional line under it. */
function Title({ id, title, body }: { id: string; title: string; body?: string }) {
  return <SectionHeading id={id} align="center" size="lg" title={title} body={body} />;
}

function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100svh-var(--nav-h))] flex-col overflow-clip print:min-h-0"
    >
      <Container className="relative z-1 pt-[clamp(1.25rem,calc(19svh-7.75rem),8rem)] text-center sm:portrait:pt-[calc(24svh-8rem)]">
        <h1
          id="hero-title"
          className="font-serif text-[clamp(2.875rem,min(1.5rem+4.6vw,11svh),5.5rem)] leading-none tracking-[-0.025em] text-balance text-ink"
        >
          {nightHome.titleLines.map((line) => (
            <span key={line} className="md:block">
              {emphasize(line, nightHome.emphasis)}{" "}
            </span>
          ))}
        </h1>
        <p className="mx-auto mt-[clamp(1rem,2.8svh,1.5rem)] max-w-[50ch] text-[1.0625rem] leading-relaxed text-pretty text-muted">
          {nightHome.subtitle}
        </p>
        <div className="mx-auto mt-[clamp(1.5rem,4.2svh,2.25rem)] max-w-lg text-left">
          <AuditUrlForm help={nightHome.help} />
        </div>
      </Container>
      <HeroScene />
    </section>
  );
}

function Checks() {
  const checks = home.tabs.filter((t) => t.id !== "fixes");
  return (
    <Section id="checks-title">
      <Title id="checks-title" title={nightHome.checksTitle} />
      <ul className="mt-12 grid gap-12 sm:mt-16 md:grid-cols-3 md:gap-14">
        {checks.map((c) => (
          <li key={c.id}>
            <h3 className="font-serif text-title-lg text-ink">{c.label}</h3>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-pretty text-muted">{c.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Report() {
  const copy = home.sampleReport;
  const { scores, topIssues } = sampleReport;
  const figures = [
    ["Overall", scores.overall],
    ["SEO", scores.seo],
    ["GEO", scores.geo],
    ["Performance", scores.performance],
  ] as const;
  return (
    <Section id="report-title">
      <Title id="report-title" title={copy.title} body={copy.body} />
      <figure className="mx-auto mt-12 max-w-3xl sm:mt-16">
        <dl className="grid grid-cols-2 gap-y-10 sm:grid-cols-4">
          {figures.map(([label, value]) => (
            <div key={label} className="flex flex-col-reverse items-center gap-2">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="font-serif text-[4rem] leading-none text-ink tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-12 border-t border-line sm:mt-16">
          {topIssues.map((issue) => (
            <li
              key={issue.id}
              className="flex items-baseline justify-between gap-6 border-b border-line py-5"
            >
              <span className="text-pretty text-ink">{issue.title}</span>
              <span className="shrink-0 text-sm text-muted tabular-nums">+{issue.impact} pts</span>
            </li>
          ))}
        </ul>
        <figcaption className="mt-5 text-center text-sm text-muted">{copy.note}</figcaption>
      </figure>
      <p className="mt-8 text-center">
        <Button href={sampleReportLinks.href} variant="secondary">
          {nightHome.reportCta}
        </Button>
      </p>
    </Section>
  );
}

function Local() {
  const { local } = home;
  return (
    <Section id="local-title">
      <Title id="local-title" title={local.title} body={local.body} />
      <p className="mt-9 text-center">
        <Button href={local.cta.href} variant="secondary">
          {local.cta.label}
        </Button>
      </p>
    </Section>
  );
}

function Pricing() {
  const { pricingTeaser } = home;
  return (
    <Section id="pricing-title">
      <Title id="pricing-title" title={pricingTeaser.title} />
      <PriceList items={pricingTiers} className="mt-12 sm:mt-16" />
      <p className="mt-10 text-center">
        <Button href={pricingTeaser.cta.href} variant="secondary">
          {pricingTeaser.cta.label}
        </Button>
      </p>
    </Section>
  );
}

export function NightHome() {
  return (
    <div className="home-minimal">
      <Hero />
      <section aria-label={enginesHeading} className="pt-6 sm:pt-10">
        <Container>
          <EngineStrip
            label={enginesHeading}
            engines={site.enginesTracked}
            disclaimer={enginesDisclaimer}
          />
        </Container>
      </section>
      <Checks />
      <Report />
      <Local />
      <Pricing />
      <Section id="faq-title">
        <Title id="faq-title" title={homeFaqHeading} />
        <Accordion
          className="mx-auto mt-12 max-w-3xl sm:mt-16"
          items={home.faq.map((f) => ({ title: f.q, content: <p>{f.a}</p> }))}
        />
      </Section>
      <Section id="closing-title">
        <Title id="closing-title" title={nightHome.closingTitle} />
        <div className="mx-auto mt-10 max-w-lg text-left">
          <AuditUrlForm showHelp={false} />
        </div>
      </Section>
    </div>
  );
}
