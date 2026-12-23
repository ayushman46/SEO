import { auditPage } from "@/content/audit";
import { sampleReportLinks } from "@/content/sample-report";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

/** /audit page header: the heading alone, so the address field sits right under it. */
export function AuditHero() {
  return (
    <header aria-labelledby="audit-title">
      <Container size="narrow" className="pt-14 text-center sm:pt-24">
        <h1 id="audit-title" className="mx-auto max-w-[18ch] font-serif text-display-lg text-balance text-ink">
          {auditPage.title}
        </h1>
      </Container>
    </header>
  );
}

/**
 * The intro and the sample-report link, rendered under the form while the page is
 * idle (T026, R4 finding 8: the field comes first, explanations after it).
 */
export function AuditHeroNotes() {
  return (
    <Container size="narrow" className="mt-10 text-center">
      <p className="mx-auto max-w-[60ch] text-[1.0625rem] leading-relaxed text-balance text-muted">{auditPage.intro}</p>
      <p className="mt-6">
        <Button href={sampleReportLinks.href} variant="secondary">
          {sampleReportLinks.hero}
        </Button>
      </p>
    </Container>
  );
}
