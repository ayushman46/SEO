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
import { JsonLd, lastUpdated } from "@/lib/seo";
import { AuditUrlForm } from "@/components/home/AuditUrlForm";
import { ClosingCta } from "@/components/pages/ClosingCta";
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
  const u = lastUpdated();
  return (
    <>
      <JsonLd data={travelJsonLd()} />
      <PageHero
        kicker={travelPage.kicker}
        title={travelPage.title}
        intro={travelPage.intro}
        motif="eye"
        seed={23}
        updated={u}
      >
        <div className="w-full max-w-2xl">
          <AuditUrlForm />
          <p className="mt-4 max-w-[60ch] text-[0.9375rem] leading-relaxed text-pretty text-muted">{travelHeroNote.body}</p>
          <div className="mt-4">
            <Button href={travelHeroNote.packageLink.href} variant="link" icon="arrow-right">
              {travelHeroNote.packageLink.label}
            </Button>
          </div>
        </div>
      </PageHero>

      <section aria-labelledby="travel-checks-title" className="pt-16 pb-16 sm:pt-24 sm:pb-24">
        <Container>
          <SectionHeading
            id="travel-checks-title"
            kicker={travelChecks.kicker}
            title={travelChecks.title}
            body={travelChecks.intro}
          />
          <ul className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
            {travelChecks.items.map((check) => (
              <li key={check.title} className="border-t border-ink pt-6">
                <Icon name={check.icon} size={22} className="text-ink-2" />
                <h3 className="mt-4 text-[1.0625rem] font-semibold tracking-[-0.01em] text-ink">{check.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-pretty text-muted">{check.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="travel-instead-title" className="border-t border-line-strong">
        <div className="paper-grain bg-paper py-16 sm:py-24">
          <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <SectionHeading id="travel-instead-title" kicker={travelWhoInstead.kicker} title={travelWhoInstead.title} />
            <div className="grid gap-5">
              {travelWhoInstead.paragraphs.map((p) => (
                <p key={p} className="max-w-[66ch] text-[1.0625rem] leading-relaxed text-pretty text-ink-2">
                  {p}
                </p>
              ))}
            </div>
          </Container>
        </div>
      </section>

      <section id={travelPackage.id} aria-labelledby="travel-package-title" className="py-16 sm:py-24">
        <Container className="grid gap-10 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] xl:gap-14">
          <div className="min-w-0">
            <SectionHeading id="travel-package-title" kicker={travelPackage.kicker} title={travelPackage.title} />
            <p className="mt-8 border-t border-line pt-4">
              <span className="block text-xs tracking-[0.08em] text-muted uppercase">{travelPackage.priceLabel}</span>
              <PriceText value={travelPackage.price} className="mt-1 block font-serif text-title-lg text-ink" />
            </p>
            <p className="mt-3 max-w-[44ch] text-[0.9375rem] leading-relaxed text-pretty text-muted">{travelPackage.priceNote}</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button href={travelPackage.cta.href} icon="arrow-right">
                {travelPackage.cta.label}
              </Button>
              <Button href={travelPackage.secondaryCta.href} variant="link">
                {travelPackage.secondaryCta.label}
              </Button>
            </div>
          </div>
          <div className="min-w-0">
            <p className="max-w-[66ch] text-[1.0625rem] leading-relaxed text-pretty text-muted">{travelPackage.summary}</p>
            <h3 className="mt-8 border-t border-line pt-5 text-kicker font-semibold text-muted uppercase">What you get</h3>
            <ul className="mt-4 grid gap-2.5">
              {travelPackage.deliverables.map((d) => (
                <li key={d} className="flex gap-3 text-[0.9375rem] leading-relaxed text-pretty text-ink-2">
                  <Icon name="check" size={16} strokeWidth={2} className="mt-1 shrink-0 text-ink-2" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section aria-labelledby="travel-faq-title" className="border-t border-line-strong">
        <div className="paper-grain bg-paper py-16 sm:py-24">
          <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
            <SectionHeading
              id="travel-faq-title"
              kicker={travelFaqHeading.kicker}
              title={travelFaqHeading.title}
              className="lg:sticky lg:top-28 lg:self-start"
            />
            <Accordion marker="circle" items={travelFaq.map((f) => ({ title: f.q, content: <p>{f.a}</p> }))} />
          </Container>
        </div>
      </section>

      <ClosingCta
        title={travelClosing.title}
        body={travelClosing.body}
        primaryCta={travelClosing.primaryCta}
        secondaryCta={travelClosing.secondaryCta}
      />
    </>
  );
}
