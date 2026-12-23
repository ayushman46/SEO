import {
  travelChecks,
  travelClosing,
  travelFaq,
  travelFaqHeading,
  travelHeroNote,
  travelPackage,
  travelPage,
  travelWhoInstead,
} from "@/content/travel";
import { JsonLd } from "@/lib/seo";
import { AuditUrlForm } from "@/components/home/AuditUrlForm";
import { ClosingCta } from "@/components/pages/ClosingCta";
import { LastUpdated } from "@/components/pages/LastUpdated";
import { PageHero } from "@/components/pages/PageHero";
import { PriceText } from "@/components/pages/PriceText";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { travelJsonLd, travelMetadata } from "./seo";

export const metadata = travelMetadata;

export default function ForTravelPage() {
  return (
    <>
      <JsonLd data={travelJsonLd()} />
      <PageHero title={travelPage.title} intro={travelPage.intro}>
        <div className="w-full">
          <AuditUrlForm className="mx-auto max-w-lg" />
          <p className="mx-auto mt-10 max-w-[60ch] text-[0.9375rem] leading-relaxed text-balance text-muted">{travelHeroNote.body}</p>
          <p className="mt-6">
            <Button href={travelHeroNote.packageLink.href} variant="secondary">
              {travelHeroNote.packageLink.label}
            </Button>
          </p>
        </div>
      </PageHero>

      <section aria-labelledby="travel-checks-title" className="pt-20 pb-16 sm:pt-32 sm:pb-24">
        <Container>
          <SectionHeading id="travel-checks-title" align="center" size="lg" title={travelChecks.title} body={travelChecks.intro} />
          <ul className="mx-auto mt-12 max-w-4xl border-t border-line sm:mt-16">
            {travelChecks.items.map((check) => (
              <li
                key={check.title}
                className="grid gap-x-14 gap-y-2 border-b border-line py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]"
              >
                <h3 className="text-[1.0625rem] font-medium text-pretty text-ink">{check.title}</h3>
                <p className="text-[0.9375rem] leading-relaxed text-pretty text-muted">{check.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="travel-instead-title" className="py-16 sm:py-24">
        <Container>
          <SectionHeading id="travel-instead-title" align="center" size="lg" title={travelWhoInstead.title} />
          <div className="mx-auto mt-8 grid max-w-[62ch] gap-5 sm:mt-10">
            {travelWhoInstead.paragraphs.map((p) => (
              <p key={p} className="text-[1.0625rem] leading-relaxed text-pretty text-muted">
                {p}
              </p>
            ))}
          </div>
        </Container>
      </section>

      <section id={travelPackage.id} aria-labelledby="travel-package-title" className="py-16 sm:py-24">
        <Container>
          <SectionHeading id="travel-package-title" align="center" size="lg" title={travelPackage.title} body={travelPackage.summary}>
            <p className="mt-9">
              <span className="sr-only">{travelPackage.priceLabel}: </span>
              <PriceText value={travelPackage.price} className="font-serif text-display-md text-ink" />
            </p>
            <p className="mx-auto mt-2 max-w-[52ch] text-[0.9375rem] leading-relaxed text-balance text-muted">
              {travelPackage.priceNote}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-x-6 gap-y-5 sm:flex-row">
              <Button href={travelPackage.cta.href} size="lg" icon="arrow-right" className="max-sm:w-full">
                {travelPackage.cta.label}
              </Button>
              <Button href={travelPackage.secondaryCta.href} variant="link">
                {travelPackage.secondaryCta.label}
              </Button>
            </div>
          </SectionHeading>
          <div className="mx-auto mt-12 max-w-3xl border-t border-line pt-8 sm:mt-16">
            <h3 className="text-[1.0625rem] font-medium text-ink">What you get</h3>
            <ul className="mt-5 grid gap-3">
              {travelPackage.deliverables.map((d) => (
                <li key={d} className="flex gap-3 text-[0.9375rem] leading-relaxed text-pretty text-ink-2">
                  <Icon name="check" size={16} strokeWidth={2} className="mt-1 shrink-0 text-muted" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section aria-labelledby="travel-faq-title" className="py-16 sm:py-24">
        <Container>
          <SectionHeading id="travel-faq-title" align="center" size="lg" title={travelFaqHeading.title} />
          <Accordion
            className="mx-auto mt-12 max-w-3xl sm:mt-16"
            items={travelFaq.map((f) => ({ title: f.q, content: <p>{f.a}</p> }))}
          />
        </Container>
      </section>

      <ClosingCta
        title={travelClosing.title}
        body={travelClosing.body}
        primaryCta={travelClosing.primaryCta}
        secondaryCta={travelClosing.secondaryCta}
      />
      <LastUpdated />
    </>
  );
}
