import { home } from "@/content/home";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Steps } from "@/components/ui/Steps";

/** Compact "how it works" under the idle form, reusing the home page copy and the shared Steps look. */
export function AuditSteps() {
  const { howItWorks } = home;
  return (
    <section aria-labelledby="audit-steps-title" className="pt-20 pb-20 sm:pt-32 sm:pb-24">
      <Container>
        <SectionHeading id="audit-steps-title" align="center" size="lg" title={howItWorks.title} />
        <Steps steps={howItWorks.steps} className="mt-12 sm:mt-16" />
      </Container>
    </section>
  );
}
