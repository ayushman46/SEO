import type { Cta } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** The centred call to action that closes an inner page. The home closes with the audit field instead. */
export function ClosingCta({
  id = "closing-title",
  title,
  body,
  primaryCta,
  secondaryCta,
}: {
  id?: string;
  title: string;
  body: string;
  primaryCta: Cta;
  secondaryCta?: Cta;
}) {
  return (
    <section aria-labelledby={id} className="py-16 sm:py-24">
      <Container>
        <SectionHeading id={id} align="center" size="lg" title={title} body={body}>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={primaryCta.href} size="lg" icon="arrow-right">
              {primaryCta.label}
            </Button>
            {secondaryCta ? (
              <Button href={secondaryCta.href} size="lg" variant="secondary">
                {secondaryCta.label}
              </Button>
            ) : null}
          </div>
        </SectionHeading>
      </Container>
    </section>
  );
}
