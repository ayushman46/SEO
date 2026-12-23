import { home } from "@/content/home";
import { Container } from "@/components/ui/Container";
import { AuditUrlForm } from "./AuditUrlForm";

/** Closing call to action: the page's one dark panel, with the URL field again. */
export function FinalCta() {
  const { finalCta } = home;
  return (
    <section aria-labelledby="final-title" className="pt-4 pb-16 sm:pb-24">
      <Container>
        <div className="rounded-panel bg-ink px-5 py-14 text-center sm:px-12 sm:py-20">
          <h2 id="final-title" className="mx-auto max-w-2xl font-serif text-display-md text-balance text-night-ink">
            {finalCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[1.0625rem] leading-relaxed text-pretty text-night-muted">
            {finalCta.body}
          </p>
          <div className="mx-auto mt-9 max-w-xl text-left">
            <AuditUrlForm tone="night" showHelp={false} />
          </div>
        </div>
      </Container>
    </section>
  );
}
