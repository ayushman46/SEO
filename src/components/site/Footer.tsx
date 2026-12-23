import Link from "next/link";
import { contentUpdated, site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { PlaceholderText, hasPlaceholder } from "@/components/ui/PlaceholderText";
import { Logo } from "./Logo";

const year = contentUpdated.slice(0, 4);

export function Footer() {
  const email = site.contactEmail.trim();
  const emailIsReal = email !== "" && !hasPlaceholder(email);
  return (
    <footer className="mt-auto border-t border-line">
      <Container className="pt-14 pb-10 sm:pt-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)]">
          <div className="max-w-xs">
            <Link href="/" aria-label="noticr home" className="inline-flex rounded-lg">
              <Logo />
            </Link>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-pretty text-muted">{site.description}</p>
            <p className="mt-4 text-sm text-muted">
              {emailIsReal ? (
                <a href={`mailto:${email}`} className="underline decoration-ink/25 underline-offset-4 hover:decoration-ink">
                  {email}
                </a>
              ) : (
                <Link href="/contact" className="underline decoration-ink/25 underline-offset-4 hover:decoration-ink">
                  Contact us
                </Link>
              )}
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {site.footerGroups.map((group, i) => (
              // phones: the longest list (services) has the right column to itself, the short ones stack on the left
              <div key={group.title} className={i === 1 ? "max-sm:col-start-2 max-sm:row-span-3 max-sm:row-start-1" : "max-sm:col-start-1"}>
                <h2 className="text-sm font-semibold text-ink">{group.title}</h2>
                <ul className="mt-3 space-y-0.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-8 items-center rounded-sm text-[0.9375rem] text-muted transition-colors hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} noticr · <PlaceholderText value={site.location} />
          </p>
          <p>{site.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}
