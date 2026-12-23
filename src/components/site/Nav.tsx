import Link from "next/link";
import { sampleReportLinks } from "@/content/sample-report";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavBackdrop } from "./NavBackdrop";
import { NavLink } from "./NavLink";

const AUDIT_HREF = "/audit";
const CONTACT_HREF = "/contact";

/**
 * Site header (minimal redesign): one white bar. Logo left, page links beside
 * it from lg, Contact and the single primary action (Free audit) on the right.
 * Below lg the links move into the menu sheet. A hairline fades in under the
 * bar once the page scrolls (NavBackdrop sets `data-scrolled`). No sign-in in v1.
 */
export function Nav() {
  const audit = site.nav.find((l) => l.href === AUDIT_HREF) ?? { label: "Free audit", href: AUDIT_HREF };
  const contact = site.nav.find((l) => l.href === CONTACT_HREF);
  const inline = site.nav.filter((l) => l.href !== AUDIT_HREF && l.href !== CONTACT_HREF);
  // The sheet lists every page except the audit (it is the button under the list), plus the
  // two reading pages that are otherwise only in the footer.
  const methodology = site.footerGroups.flatMap((g) => g.links).find((l) => l.href === "/methodology");
  const menuLinks = [
    ...site.nav.filter((l) => l.href !== AUDIT_HREF),
    { label: "Sample report", href: sampleReportLinks.href },
    ...(methodology ? [methodology] : []),
  ];

  const linkClass =
    "inline-flex h-9 items-center rounded-control px-3 text-[0.9375rem] font-medium text-muted transition-colors hover:text-ink aria-[current=page]:text-ink";

  return (
    <header className="sticky top-0 z-50 h-(--nav-h) bg-white">
      <NavBackdrop />
      <Container size="wide" className="flex h-full items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link href="/" aria-label="noticr home" className="inline-flex rounded-lg py-1">
            <Logo />
          </Link>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {inline.map((link) => (
                <li key={link.href}>
                  <NavLink href={link.href} className={linkClass}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          {contact ? (
            <NavLink href={contact.href} className={`${linkClass} max-sm:hidden`}>
              {contact.label}
            </NavLink>
          ) : null}
          <Button href={audit.href} variant="secondary" size="sm" className="h-10 px-4.5">
            {audit.label}
          </Button>
          <MobileMenu links={menuLinks} cta={audit} className="lg:hidden" />
        </div>
      </Container>
    </header>
  );
}
