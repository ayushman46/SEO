import Link from "next/link";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { cx } from "@/components/ui/cx";
import { PriceText, splitPriceParts } from "./PriceText";

export type PriceListItem = { name: string; price: string; description: string; cadence?: string; href?: string };

/** Ruled price list: name and price on one line, the description under the name. Used on the home and /pricing. */
export function PriceList({
  items,
  headingLevel = 3,
  className,
}: {
  items: readonly PriceListItem[];
  headingLevel?: 3 | 4;
  className?: string;
}) {
  const H = `h${headingLevel}` as "h3" | "h4";
  return (
    <ul className={cx("mx-auto max-w-3xl border-t border-line", className)}>
      {items.map((item) => {
        const { prefix, figure, suffix } = splitPriceParts(item.price);
        const after = item.cadence ?? suffix;
        return (
          <li
            key={item.name}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1.5 border-b border-line py-7 sm:gap-x-8"
          >
            <H className="text-[1.0625rem] font-medium text-ink">
              {item.href ? (
                <Link
                  href={item.href}
                  className="rounded-sm underline decoration-ink/20 underline-offset-[5px] hover:decoration-ink"
                >
                  {item.name}
                </Link>
              ) : (
                item.name
              )}
            </H>
            <p className="text-right">
              {prefix ? <span className="text-sm text-muted">{prefix} </span> : null}
              <PriceText value={figure} className="font-serif text-title-lg text-ink" />
              {after ? <span className="ml-2 text-sm text-muted">{after}</span> : null}
            </p>
            <p className="col-span-2 max-w-[56ch] text-[0.9375rem] leading-relaxed text-pretty text-muted sm:col-span-1">
              <PlaceholderText value={item.description} />
            </p>
          </li>
        );
      })}
    </ul>
  );
}
