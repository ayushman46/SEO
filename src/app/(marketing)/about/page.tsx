import { aboutClosing, aboutFounder, aboutPage, aboutSections } from "@/content/about";
import type { ReactNode } from "react";
import { JsonLd, innerPageLd, pageMetadata } from "@/lib/seo";
import { ClosingCta } from "@/components/pages/ClosingCta";
import { emphasize } from "@/components/home/emphasize";
import { LastUpdated } from "@/components/pages/LastUpdated";
import { PageHero } from "@/components/pages/PageHero";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { PlaceholderText } from "@/components/ui/PlaceholderText";

export const metadata = pageMetadata.about;

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

/** A ruled row: the title on the left, its text on the right from md. */
function Row({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="grid gap-x-14 gap-y-4 border-t border-line py-10 last:border-b sm:py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]"
    >
      <h2 id={`${id}-title`} className="font-serif text-title-lg text-balance text-ink">
        {title}
      </h2>
      <div className="text-[1.0625rem] leading-relaxed text-pretty text-muted">{children}</div>
    </section>
  );
}

/**
 * "Who runs noticr": the person behind the studio, with his own profiles. rel="me" ties
 * the profiles to this page (and to the founder Person in the Organization JSON-LD).
 */
function WhoRunsNoticr() {
  return (
    <Row id="who-runs-noticr" title={aboutFounder.title}>
      <p>{aboutFounder.body}</p>
      <ul className="mt-6 flex flex-wrap gap-3" aria-label={`${aboutFounder.name} elsewhere`}>
        {aboutFounder.profiles.map((p) => (
          <li key={p.href}>
            <a
              href={p.href}
              rel="me noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-pill bg-white px-5 text-[0.9375rem] font-medium text-ink shadow-[inset_0_0_0_1px_var(--color-line-strong)] transition-colors hover:bg-paper"
            >
              {p.label}
              <Icon name="arrow-up-right" size={16} className="text-muted" />
            </a>
          </li>
        ))}
      </ul>
    </Row>
  );
}

export default function AboutPage() {
  return (
    <>
      <JsonLd data={innerPageLd({ name: "About", description: aboutPage.metaDescription, path: "/about" })} />
      <PageHero title={emphasize(aboutPage.title)} intro={aboutPage.intro} />

      <Container className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl">
          {aboutSections.map((s) => (
            <Row key={s.title} id={`about-${slug(s.title)}`} title={s.title}>
              <p>
                <PlaceholderText value={s.body} />
              </p>
            </Row>
          ))}
          <WhoRunsNoticr />
        </div>
      </Container>

      <ClosingCta
        title={aboutClosing.title}
        body={aboutClosing.body}
        primaryCta={aboutClosing.primaryCta}
        secondaryCta={aboutClosing.secondaryCta}
      />
      <LastUpdated />
    </>
  );
}
