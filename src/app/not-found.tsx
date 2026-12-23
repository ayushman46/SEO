import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SiteChrome } from "@/components/site/SiteChrome";
import { emphasize } from "@/components/home/emphasize";
import { notFoundCopy } from "@/content/site";
import type { Metadata } from "next";

/** Own title and a single robots tag, so the 404 never also says "index, follow" (R6 finding 8). */
export const metadata: Metadata = {
  title: "Page not found",
  description: notFoundCopy.body,
  robots: { index: false, follow: true },
};

/** Root 404: renders inside the bare root layout, so it composes the site chrome itself. */
export default function NotFound() {
  return (
    <SiteChrome>
      <Container className="flex flex-col items-center py-24 text-center sm:py-32">
        <p className="text-sm text-muted">{notFoundCopy.kicker}</p>
        <h1 className="mt-4 max-w-2xl font-serif text-display-lg text-balance text-ink">
          {emphasize(notFoundCopy.title)}
        </h1>
        <p className="mt-5 max-w-md text-balance text-muted">{notFoundCopy.body}</p>
        <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:flex-row">
          <Button href={notFoundCopy.primary.href} size="lg" icon="arrow-right">
            {notFoundCopy.primary.label}
          </Button>
          <Button href={notFoundCopy.secondary.href} size="lg" variant="secondary">
            {notFoundCopy.secondary.label}
          </Button>
        </div>
      </Container>
    </SiteChrome>
  );
}
