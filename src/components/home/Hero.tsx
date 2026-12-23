import { home } from "@/content/home";
import { sampleReportLinks } from "@/content/sample-report";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { AuditUrlForm } from "./AuditUrlForm";
import { emphasize } from "./emphasize";
import { HeroShowcase } from "./HeroShowcase";

/**
 * Home hero (minimal redesign): no imagery. A quiet eyebrow, the serif H1, the
 * offer subtitle, the URL field as the one primary action, then two text links
 * (services, sample report). A faint blue wash behind the headline is the only
 * decoration. The whole block fits the first 375x812 screen.
 */
export function Hero() {
  const { hero } = home;
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-clip">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[radial-gradient(55%_60%_at_50%_0%,var(--color-accent-soft),transparent)] opacity-80"
      />
      <Container className="pt-12 text-center sm:pt-16 lg:pt-20">
        <p className="inline-flex max-w-full items-center gap-2 text-[0.8125rem] leading-snug font-medium text-ink-2">
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-accent" />
          <span className="text-balance">{hero.eyebrow}</span>
        </p>
        <h1
          id="hero-title"
          className="mx-auto mt-5 max-w-[15ch] font-serif text-display-xl text-balance text-ink sm:mt-6 sm:max-w-[17ch]"
        >
          {emphasize(hero.title)}
        </h1>
        <p className="mx-auto mt-5 max-w-[58ch] text-base leading-relaxed text-pretty text-muted sm:mt-6 sm:text-[1.0625rem]">
          {hero.subtitle}
        </p>
        <div className="mx-auto mt-8 max-w-xl text-left sm:mt-10">
          <AuditUrlForm />
        </div>
        <div className="mt-7 flex flex-col items-center justify-center gap-x-8 gap-y-3 sm:flex-row">
          <Button href={hero.secondaryCta.href} variant="link" icon="arrow-right">
            {hero.secondaryCta.label}
          </Button>
          <Button href={sampleReportLinks.href} variant="link" icon="arrow-right">
            {sampleReportLinks.hero}
          </Button>
        </div>
      </Container>
      <HeroShowcase />
    </section>
  );
}
