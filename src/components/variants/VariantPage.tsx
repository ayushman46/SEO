import Link from "next/link";
import type { ReactNode } from "react";
import { variantClosing, variants, type VariantCopy, type VariantId } from "@/content/variants";
import { AuditUrlForm } from "@/components/home/AuditUrlForm";
import { emphasize } from "@/components/home/emphasize";
import { FeatureTabs } from "@/components/home/FeatureTabs";
import { SampleReport } from "@/components/home/SampleReport";
import { Faq, LocalBusiness, PricingTeaser, Problem, ProofAndEngines } from "@/components/home/Sections";
import { Container } from "@/components/ui/Container";
import { cx } from "@/components/ui/cx";
import { Icon } from "@/components/ui/Icon";

/**
 * The two unlisted comparison pages, /preview/night and /preview/blue. `data-variant`
 * on the wrapper selects the look (globals.css, "Site theme"); `scene` is the
 * illustration pinned to the bottom of the first screen. Hero text uses the
 * fixed light `night-ink` colour because both heroes are dark grounds.
 */
export function VariantPage({
  variant,
  scene,
}: {
  variant: VariantId;
  scene: ReactNode;
}) {
  const copy: VariantCopy = variants[variant];
  return (
    <div data-variant={variant}>
      <section
        aria-labelledby="hero-title"
        className={cx(
          "variant-hero relative isolate flex min-h-[calc(100svh-var(--nav-h))] flex-col overflow-clip",
          variant === "blue" ? "bg-(--hero-blue)" : "bg-white",
        )}
      >
        <Container className="relative z-10 pt-10 pb-10 text-center sm:pt-14">
          <Link
            href={copy.pill.href}
            className="inline-flex max-w-full items-center gap-2 rounded-pill border border-[rgb(255_255_255/0.28)] py-1 pr-3 pl-1 text-[0.8125rem] font-medium text-night-ink transition-colors hover:border-[rgb(255_255_255/0.6)]"
          >
            <span className="rounded-pill bg-night-ink px-2 py-0.5 text-xs font-semibold text-[#08080a]">
              {copy.pill.tag}
            </span>
            {copy.pill.label}
            <Icon name="arrow-right" size={14} />
          </Link>
          <h1
            id="hero-title"
            className="mx-auto mt-6 font-serif text-[clamp(2.5rem,1.2rem+5.4vw,5.25rem)] leading-[1.06] text-balance text-night-ink"
          >
            {copy.titleLines.map((line) => (
              <span key={line} className="md:block">
                {copy.emphasis ? emphasize(line, copy.emphasis) : line}{" "}
              </span>
            ))}
          </h1>
          <p className="mx-auto mt-5 max-w-[54ch] text-base leading-relaxed text-pretty text-[rgb(255_255_255/0.72)] sm:text-[1.0625rem]">
            {copy.subtitle}
          </p>
          <div className="mx-auto mt-8 max-w-lg text-left">
            <AuditUrlForm tone="night" showHelp={false} />
          </div>
        </Container>
        <div aria-hidden className="relative mt-auto h-[clamp(14rem,24.5vw,28rem)] w-full">
          {scene}
        </div>
      </section>

      <ProofAndEngines />
      <Problem />
      <FeatureTabs />
      <SampleReport />
      <LocalBusiness />
      <PricingTeaser />
      <Faq />

      <section aria-labelledby="closing-title" className="border-t border-line py-20 text-center sm:py-28">
        <Container>
          <h2 id="closing-title" className="mx-auto max-w-2xl font-serif text-display-lg text-balance text-ink">
            {variantClosing.title}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[1.0625rem] leading-relaxed text-muted">{variantClosing.body}</p>
          <div className="mx-auto mt-9 max-w-xl text-left">
            <AuditUrlForm showHelp={false} />
          </div>
        </Container>
      </section>
    </div>
  );
}
