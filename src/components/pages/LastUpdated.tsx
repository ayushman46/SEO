import { lastUpdated } from "@/lib/seo";
import { Container } from "@/components/ui/Container";

/** The quiet dateline that closes a marketing page, just above the footer. */
export function LastUpdated() {
  const u = lastUpdated();
  return (
    <Container className="pb-10">
      <p className="text-center text-xs text-muted">
        {u.label} <time dateTime={u.iso}>{u.display}</time>
      </p>
    </Container>
  );
}
