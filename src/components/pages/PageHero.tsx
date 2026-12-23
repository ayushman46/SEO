import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { cx } from "@/components/ui/cx";
import { PlaceholderText } from "@/components/ui/PlaceholderText";

/**
 * Inner-page header: the serif title, one paragraph and whatever actions the page
 * passes. Centred like the home. `align="left"` is for the document pages, where
 * the title lines up with the contents list below and carries its date.
 */
export function PageHero({
  id = "page-title",
  title,
  intro,
  align = "center",
  updated,
  children,
}: {
  id?: string;
  title: ReactNode;
  intro?: string;
  align?: "center" | "left";
  /** from lastUpdated(); marketing pages close with <LastUpdated /> instead */
  updated?: { label: string; iso: string; display: string };
  children?: ReactNode;
}) {
  const center = align === "center";
  return (
    <section aria-labelledby={id}>
      <Container className={cx("pt-14 sm:pt-24", center && "text-center")}>
        <h1 id={id} className={cx("max-w-4xl font-serif text-display-lg text-balance text-ink", center && "mx-auto")}>
          {title}
        </h1>
        {intro ? (
          <p className={cx("mt-6 max-w-[58ch] text-[1.0625rem] leading-relaxed text-muted", center ? "mx-auto text-balance" : "text-pretty")}>
            <PlaceholderText value={intro} />
          </p>
        ) : null}
        {children ? (
          <div className={cx("mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center", center && "sm:justify-center")}>
            {children}
          </div>
        ) : null}
        {updated ? (
          <p className="mt-6 text-sm text-muted">
            {updated.label} <time dateTime={updated.iso}>{updated.display}</time>
          </p>
        ) : null}
      </Container>
    </section>
  );
}
