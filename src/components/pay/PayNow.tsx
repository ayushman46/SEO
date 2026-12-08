import { buttonClass } from "@/components/ui/Button";
import { isRazorpayUrl, parseFixedPrice, payLinkFor, upiLink } from "@/lib/pay";

/**
 * "Pay now" for one fixed-price service, shown only when a checkout link is configured for that
 * service and currency (NEXT_PUBLIC_PAY_LINK_<SLUG>_<CUR>). "From" prices never get one: a person
 * confirms those first. With nothing configured this renders nothing, so pages look as before.
 */
export function PayNow({
  slug,
  price,
  label,
  className,
}: {
  slug: string | null;
  /** the display price, e.g. "$149" or "₹9,999" */
  price: string;
  /** service name, used in the accessible name and the UPI note */
  label: string;
  className?: string;
}) {
  if (!slug) return null;
  const fixed = parseFixedPrice(price);
  if (!fixed) return null;
  const href = payLinkFor(slug, fixed.currency);
  const upi = fixed.currency === "INR" ? upiLink(fixed.amount, `noticr ${label}`) : null;
  if (!href && !upi) return null;

  return (
    <div className={className}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClass({ variant: "primary", size: "sm" })}>
            Pay now
            <span className="sr-only">
              : {label}, {price} (opens checkout in a new tab)
            </span>
          </a>
        ) : null}
        {upi ? (
          <a href={upi} className="text-sm font-medium text-accent-ink underline decoration-accent-ink/30 underline-offset-4 hover:decoration-accent-ink">
            Pay by UPI
            <span className="sr-only">: {label}, {price}</span>
          </a>
        ) : null}
      </div>
      {href && isRazorpayUrl(href) ? (
        <p className="mt-2 text-xs text-muted">Secure checkout by Razorpay. Prices exclude GST.</p>
      ) : null}
    </div>
  );
}
