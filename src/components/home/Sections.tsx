import Link from "next/link";
import * as homeContent from "@/content/home";
import { enginesDisclaimer, enginesHeading, site } from "@/content/site";
import { services } from "@/content/services";
import { pricingTiers } from "@/content/pricing";
import { PriceText, QualifiedPriceText } from "@/components/pages/PriceText";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cx } from "@/components/ui/cx";
import { EngineStrip } from "@/components/ui/EngineStrip";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { FeatureItem } from "@/content/types";

/*
 * Home sections after the hero (minimal redesign): white and paper bands that
 * meet on straight hairlines, no cards with shadows, no icon tiles, no
 * imagery. Copy, prices and the problem statistic's source link are unchanged.
 */

const { home } = homeContent;
const problemSource = homeContent.homeProblemSource;

/* ---------- Proof line + engines ---------- */

export function ProofAndEngines() {
  return (
    <section aria-label={enginesHeading} className="pt-12 pb-4 sm:pt-16">
      <Container>
        <p className="mx-auto max-w-xl text-center text-sm leading-relaxed text-balance text-muted sm:text-[0.9375rem]">
          {home.proofLine}
        </p>
        <EngineStrip
          label={enginesHeading}
          labelStyle="kicker"
          engines={site.enginesTracked}
          disclaimer={enginesDisclaimer}
          className="mt-12"
        />
      </Container>
    </section>
  );
}

/* ---------- Shared: a ruled grid of points (icon, title, body) ---------- */

function PointGrid({ points }: { points: FeatureItem[] }) {
  return (
    <ul className="grid gap-x-10 sm:grid-cols-2">
      {points.map((point) => (
        <li key={point.title} className="border-t border-line-strong py-7">
          <Icon name={point.icon} size={22} className="text-accent-ink" />
          <h3 className="mt-4 text-[1.0625rem] font-semibold tracking-[-0.01em] text-ink">{point.title}</h3>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-pretty text-muted">{point.body}</p>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Problem ---------- */

export function Problem() {
  const { problem } = home;
  return (
    <section aria-labelledby="problem-title" className="mt-14 border-y border-line bg-paper py-16 sm:mt-20 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <SectionHeading
          id="problem-title"
          kicker={problem.kicker}
          title={problem.title}
          body={problem.body}
          measure="wide"
          className="lg:sticky lg:top-28 lg:self-start"
        >
          <p className="mt-4 text-xs text-muted">
            Source:{" "}
            <a
              href={problemSource.href}
              rel="noopener noreferrer"
              className="rounded-sm underline decoration-ink/25 underline-offset-4 hover:text-ink hover:decoration-ink"
            >
              {problemSource.label}
            </a>
          </p>
        </SectionHeading>
        <PointGrid points={problem.points} />
      </Container>
    </section>
  );
}

/* ---------- How it works ---------- */

export function HowItWorks() {
  const { howItWorks } = home;
  return (
    <section aria-labelledby="how-title" className="border-t border-line py-16 sm:py-24">
      <Container>
        <SectionHeading id="how-title" kicker={howItWorks.kicker} title={howItWorks.title} />
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-10">
          {howItWorks.steps.map((step, i) => (
            <li key={step.title} className="border-t border-ink pt-6">
              <span aria-hidden className="font-serif text-title-lg text-accent-ink tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-[1.0625rem] font-semibold tracking-[-0.01em] text-ink">
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-2 max-w-sm text-[0.9375rem] leading-relaxed text-pretty text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ---------- For local businesses ---------- */

export function LocalBusiness() {
  const { local } = home;
  return (
    <section aria-labelledby="local-title" className="border-t border-line py-16 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <SectionHeading
          id="local-title"
          kicker={local.kicker}
          title={local.title}
          body={local.body}
          measure="wide"
          className="lg:sticky lg:top-28 lg:self-start"
        >
          <div className="mt-8">
            <Button href={local.cta.href} variant="secondary" icon="arrow-right">
              {local.cta.label}
            </Button>
          </div>
        </SectionHeading>
        <PointGrid points={local.points} />
      </Container>
    </section>
  );
}

/* ---------- Services teaser ---------- */

/** Leading price token: "$39", "From $99", "₹999/month", "$19/month". */
const PRICE_TOKEN = /^(From\s+)?[$₹][\d,]+(?:\.\d+)?(\/month)?/;

/**
 * "$99 per location" -> the amount as one unbreakable run with any qualifier in
 * muted type after it. A line without a leading price ("Included in the Full
 * audit · $39") is set whole.
 */
function PriceLine({ value }: { value: string }) {
  const v = value.trim();
  const m = PRICE_TOKEN.exec(v);
  const qualifier = m ? v.slice(m[0].length).trim() : "";
  return (
    <span className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 sm:justify-end sm:text-right">
      {m ? (
        <PriceText value={m[0]} className="text-[0.9375rem] font-semibold whitespace-nowrap text-ink" />
      ) : (
        <QualifiedPriceText value={v} className="text-[0.8125rem] leading-snug font-medium text-pretty text-ink-2" />
      )}
      {qualifier ? <span className="text-[0.8125rem] leading-snug text-muted">{qualifier}</span> : null}
    </span>
  );
}

/** The services as one ruled index: name and tagline left, price right, each row a link. */
export function ServicesTeaser() {
  const { servicesTeaser } = home;
  return (
    <section aria-labelledby="services-title" className="border-y border-line bg-paper py-16 sm:py-24">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="services-title"
            kicker={servicesTeaser.kicker}
            title={servicesTeaser.title}
            body={servicesTeaser.body}
            measure="wide"
          />
          <Button href="/services" variant="secondary" icon="arrow-right" className="self-start lg:self-auto">
            All services
          </Button>
        </div>
        <ul className="mt-12 grid gap-x-12 lg:grid-cols-2">
          {services.map((service) => (
            <li key={service.slug} className="border-t border-line-strong">
              <Link
                href={`/services#${service.slug}`}
                className="group grid gap-x-6 gap-y-2 py-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,11rem)] sm:items-baseline"
              >
                <span className="min-w-0">
                  <span className="flex items-center gap-2 text-[1.0625rem] font-semibold tracking-[-0.01em] text-ink">
                    {service.name}
                    <Icon
                      name="arrow-up-right"
                      size={16}
                      className="text-faint transition-colors group-hover:text-accent-ink"
                    />
                  </span>
                  <span className="mt-1.5 block text-[0.9375rem] leading-relaxed text-pretty text-muted">
                    {service.tagline}
                  </span>
                </span>
                <PriceLine value={service.priceFrom} />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- Pricing teaser ---------- */

export function PricingTeaser() {
  const { pricingTeaser } = home;
  return (
    <section aria-labelledby="pricing-title" className="py-16 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-20">
        <SectionHeading
          id="pricing-title"
          kicker={pricingTeaser.kicker}
          title={pricingTeaser.title}
          body={pricingTeaser.body}
          measure="wide"
        >
          <div className="mt-8">
            <Button href={pricingTeaser.cta.href} variant="secondary" icon="arrow-right">
              {pricingTeaser.cta.label}
            </Button>
          </div>
        </SectionHeading>
        <ul className="overflow-hidden rounded-panel bg-white shadow-[inset_0_0_0_1px_var(--color-line)]">
          {pricingTiers.map((tier) => {
            const highlighted = "highlighted" in tier && tier.highlighted;
            return (
              <li
                key={tier.name}
                className={cx(
                  "relative flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line px-6 py-5 last:border-b-0 sm:px-8 sm:py-6",
                  highlighted && "bg-paper",
                )}
              >
                {highlighted ? <span aria-hidden className="absolute inset-y-0 left-0 w-0.5 bg-accent" /> : null}
                <div className="min-w-0">
                  <h3 className="text-[1.0625rem] font-semibold tracking-[-0.01em] text-ink">{tier.name}</h3>
                  <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-pretty text-muted">{tier.description}</p>
                </div>
                <p className="shrink-0 text-right">
                  <PriceText value={tier.price} className="font-serif text-title-lg text-ink" />
                  <span className="ml-1.5 text-sm text-muted">{tier.cadence}</span>
                </p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- FAQ ---------- */

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="border-t border-line py-16 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
        <SectionHeading
          id="faq-title"
          kicker="FAQ"
          title={homeContent.homeFaqHeading}
          className="lg:sticky lg:top-28 lg:self-start"
        />
        <Accordion items={home.faq.map((f) => ({ title: f.q, content: <p>{f.a}</p> }))} />
      </Container>
    </section>
  );
}
