import type { PriceExtra } from "@/content/types";
import { Icon } from "@/components/ui/Icon";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { PriceList } from "./PriceList";

/**
 * The services that are not pricing tiers, with the notes for that price set, shown under
 * the tiers on /pricing: "Other services" in the USD panel, "India extras" in the INR panel.
 * Notes, their heading and the comparison are optional (the USD panel has only the note and
 * the tax line). `idPrefix` keeps heading ids unique: both panels are in the HTML.
 * Server component: all text is in the HTML.
 */
export function PricingExtras({
  idPrefix,
  heading,
  extras,
  notesHeading,
  notes,
  comparison,
  note,
  taxNote,
}: {
  idPrefix: string;
  heading: string;
  extras: readonly PriceExtra[];
  notesHeading?: string;
  notes?: readonly string[];
  comparison?: { text: string; source: { label: string; href: string } };
  note: string;
  /** Set in ink under the note (the USD panel; the INR intro already states tax). */
  taxNote?: string;
}) {
  const notesTitleId = `${idPrefix}-notes-title`;
  return (
    <div className="mx-auto max-w-3xl pt-16 sm:pt-20">
      <section aria-labelledby={`${idPrefix}-title`}>
        <h3 id={`${idPrefix}-title`} className="text-center font-serif text-display-lg text-balance text-ink">
          {heading}
        </h3>
        <PriceList items={extras} headingLevel={4} className="mt-10 sm:mt-12" />
      </section>

      <section aria-labelledby={notesHeading ? notesTitleId : undefined} className="mt-8 text-[0.9375rem] leading-relaxed text-pretty">
        {notesHeading ? (
          <h3 id={notesTitleId} className="mt-14 font-serif text-title-lg text-balance text-ink">
            {notesHeading}
          </h3>
        ) : null}
        {notes?.length ? (
          <ul className="mt-5 grid gap-3">
            {notes.map((n) => (
              <li key={n} className="flex gap-3 text-ink-2">
                <Icon name="check" size={16} strokeWidth={2} className="mt-1 shrink-0 text-muted" />
                <PlaceholderText value={n} />
              </li>
            ))}
          </ul>
        ) : null}
        <p className="mt-6 text-muted">
          <PlaceholderText value={note} />
        </p>
        {taxNote ? <p className="mt-3 text-ink-2">{taxNote}</p> : null}
        {comparison ? (
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {comparison.text}{" "}
            <a
              href={comparison.source.href}
              rel="noopener noreferrer"
              className="rounded-sm text-accent-ink underline decoration-accent-ink/30 underline-offset-[4px] hover:decoration-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Source: {comparison.source.label}
            </a>
          </p>
        ) : null}
      </section>
    </div>
  );
}
