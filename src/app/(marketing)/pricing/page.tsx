import {
  currencyLabels,
  pricingClosing,
  pricingExtrasHeading,
  pricingExtrasUsd,
  pricingFaq,
  pricingFaqHeading,
  pricingHighlightLabel,
  pricingIndiaComparison,
  pricingIndiaExtras,
  pricingIndiaHeading,
  pricingIndiaNotes,
  pricingNote,
  pricingNoteInr,
  pricingOrderSteps,
  pricingPage,
  pricingRateCardHeader,
  pricingServicesLink,
  pricingTaxNote,
  pricingTiers,
  pricingTiersInr,
} from "@/content/pricing";
import { JsonLd, faqLd, innerPageLd, offerCatalogLd, offerSourceFromExtra, pageMetadata } from "@/lib/seo";
import { ClosingCta } from "@/components/pages/ClosingCta";
import { CurrencySwitch } from "@/components/pages/CurrencySwitch";
import { LastUpdated } from "@/components/pages/LastUpdated";
import { PricingExtras } from "@/components/pages/PricingExtras";
import { PageHero } from "@/components/pages/PageHero";
import { PricingCard } from "@/components/pages/PricingCard";
import type { PricingTier } from "@/content/types";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Steps } from "@/components/ui/Steps";

export const metadata = pageMetadata.pricing;

/** One column per tier; each PricingCard spans the five shared rows, so prices and lists line up. */
function RateSheet({ tiers, idSuffix }: { tiers: readonly PricingTier[]; idSuffix?: string }) {
  return (
    <ul className="grid gap-x-10 md:grid-cols-2 xl:grid-cols-4">
      {tiers.map((tier) => (
        <li
          key={tier.name}
          className="min-w-0 pb-14 md:row-span-5 md:grid md:grid-rows-subgrid xl:pb-0"
        >
          <PricingCard tier={tier} highlightLabel={pricingHighlightLabel} idSuffix={idSuffix} />
        </li>
      ))}
    </ul>
  );
}

/** The two promises that hold for every tier, in either currency. */
function TermsLines() {
  return (
    <p className="mx-auto max-w-[60ch] text-center text-[0.9375rem] leading-relaxed text-balance text-muted xl:mt-14">
      {pricingRateCardHeader.lines.join(" ")}
    </p>
  );
}

export default function PricingPage() {
  const faq = faqLd(pricingFaq);
  const hasFaqLd = Array.isArray(faq.mainEntity) && faq.mainEntity.length > 0;

  return (
    <>
      <JsonLd
        data={[
          ...innerPageLd({ name: "Pricing", description: pricingPage.metaDescription, path: "/pricing" }),
          // Tiers plus "Other services", so the structured price list matches the visible one (R7 #20).
          offerCatalogLd([...pricingTiers, ...pricingExtrasUsd.map(offerSourceFromExtra)]),
          ...(hasFaqLd ? [faq] : []),
        ]}
      />
      <PageHero title={pricingPage.title} intro={pricingPage.intro} />

      {/* Every tier on one baseline, the currency choice above them, quiet links per
          tier and one primary action under the lists. */}
      <section aria-labelledby="plans-title" className="pt-8 pb-16 sm:pt-10 sm:pb-24">
        <Container>
          <h2 id="plans-title" className="sr-only">
            Plans and prices
          </h2>
          <CurrencySwitch
            label={currencyLabels.switchLabel}
            intro={currencyLabels.intro}
            labels={{ usd: currencyLabels.usd, inr: currencyLabels.inr }}
            panels={{
              usd: (
                <>
                  <RateSheet tiers={pricingTiers} />
                  <TermsLines />
                  <PricingExtras
                    idPrefix="usd-extras"
                    heading={pricingExtrasHeading}
                    extras={pricingExtrasUsd}
                    note={pricingNote}
                    taxNote={pricingTaxNote}
                  />
                </>
              ),
              inr: (
                <>
                  <div className="mx-auto mb-12 max-w-[60ch] text-center">
                    <h3 className="text-[1.0625rem] font-medium text-ink">{pricingIndiaHeading.title}</h3>
                    <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-pretty text-muted">{pricingIndiaHeading.intro}</p>
                  </div>
                  <RateSheet tiers={pricingTiersInr} idSuffix="inr" />
                  <TermsLines />
                  <PricingExtras
                    idPrefix="india-extras"
                    heading="India extras"
                    extras={pricingIndiaExtras}
                    notesHeading="Paying from India"
                    notes={pricingIndiaNotes}
                    comparison={pricingIndiaComparison}
                    note={pricingNoteInr}
                  />
                </>
              ),
            }}
          />
          <div className="mt-12 flex flex-col items-center justify-center gap-x-6 gap-y-5 sm:flex-row">
            <Button href={pricingClosing.secondaryCta.href} size="lg" icon="arrow-right" className="max-sm:w-full">
              {pricingClosing.secondaryCta.label}
            </Button>
            <Button href={pricingServicesLink.href} variant="link">
              {pricingServicesLink.label}
            </Button>
          </div>
        </Container>
      </section>

      <section aria-labelledby="order-steps-title" className="py-16 sm:py-24">
        <Container>
          <SectionHeading id="order-steps-title" align="center" size="lg" title={pricingOrderSteps.title} />
          <Steps steps={pricingOrderSteps.steps} className="mt-12 sm:mt-16" />
        </Container>
      </section>

      <section aria-labelledby="pricing-faq-title" className="py-16 sm:py-24">
        <Container>
          <SectionHeading id="pricing-faq-title" align="center" size="lg" title={pricingFaqHeading.title} />
          <Accordion
            className="mx-auto mt-12 max-w-3xl sm:mt-16"
            visible={6}
            items={pricingFaq.map((f) => ({ title: f.q, content: <p><PlaceholderText value={f.a} /></p> }))}
          />
          <p className="mt-10 text-center">
            <Button href={pricingFaqHeading.cta.href} variant="secondary">
              {pricingFaqHeading.cta.label}
            </Button>
          </p>
        </Container>
      </section>

      <ClosingCta
        title={pricingClosing.title}
        body={pricingClosing.body}
        primaryCta={pricingClosing.primaryCta}
        secondaryCta={pricingClosing.secondaryCta}
      />
      <LastUpdated />
    </>
  );
}
