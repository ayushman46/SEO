import { Fragment } from "react";
import { home } from "@/content/home";
import { sampleReportLinks } from "@/content/sample-report";
import { HeroCollage } from "@/components/collage/HeroCollage";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { AuditUrlForm } from "./AuditUrlForm";

/** Sets the first standalone "seen" in italic serif, if present. Copy stays untouched otherwise. */
export function emphasize(text: string, word = "seen") {
  const re = new RegExp(`\\b(${word})\\b`, "i");
  const m = re.exec(text);
  if (!m) return text;
  return (
    <Fragment>
      {text.slice(0, m.index)}
      <em className="pr-[0.04em] italic">{m[1]}</em>
      {text.slice(m.index + m[1].length)}
    </Fragment>
  );
}

/**
 * Home hero, v1.1 layout (restored in T033): the tall collage, eyebrow pill, H1,
 * the offer subtitle, the URL field, then two quiet links (services, sample
 * report). Below md the collage band is short and the gaps are tighter, so the
 * headline, the URL field and its button fit the first 375x812 screen.
 * `hero-eye-scope` lets the painted eye blink once when the field takes
 * focus (signature moment 1, CSS only, see globals.css).
 */
export function Hero() {
  const { hero } = home;
  return (
    <section aria-labelledby="hero-title" className="hero-eye-scope relative">
      <HeroCollage />
      <Container className="relative z-10 -mt-7 text-center md:-mt-6">
        <p className="inline-flex max-w-full items-center gap-2 rounded-pill bg-white px-4 py-2 text-[0.8125rem] leading-snug font-medium text-ink-2 shadow-pill ring-1 ring-ink/[0.06]">
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-accent" />
          <span className="text-balance">{hero.eyebrow}</span>
        </p>
        <h1
          id="hero-title"
          className="mx-auto mt-5 max-w-[14ch] md:mt-8 font-serif text-display-xl text-balance text-ink sm:max-w-[16ch] lg:max-w-[18ch]"
        >
          {emphasize(hero.title)}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed md:mt-7 text-pretty text-muted sm:text-lg">
          {hero.subtitle}
        </p>
        <div className="mx-auto mt-6 max-w-2xl text-left md:mt-10">
          <AuditUrlForm />
        </div>
        <div className="mt-6 flex flex-col items-center justify-center gap-x-8 gap-y-3 sm:flex-row">
          <Button href={hero.secondaryCta.href} variant="link" icon="arrow-right">
            {hero.secondaryCta.label}
          </Button>
          <Button href={sampleReportLinks.href} variant="link" icon="arrow-right">
            {sampleReportLinks.hero}
          </Button>
        </div>
      </Container>
    </section>
  );
}
