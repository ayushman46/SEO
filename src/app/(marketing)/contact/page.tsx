import { CONTACT_HONEYPOT_FIELD } from "@/app/actions/contact-schema";
import { contactNextSteps, contactPage } from "@/content/contact";
import { site } from "@/content/site";
import { JsonLd, innerPageLd, pageMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/pages/PageHero";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cx } from "@/components/ui/cx";
import { stripPlaceholder } from "@/components/ui/PlaceholderText";
import { Steps } from "@/components/ui/Steps";

export const metadata = pageMetadata.contact;

/** Hides the audit prompt while the form carries a quote from an audit (ContactForm's data-has-quote, R7 #11). */
const HIDE_WITH_QUOTE = "group-has-[[data-has-quote]]/contact:hidden";

export default function ContactPage() {
  const email = stripPlaceholder(site.contactEmail).trim();

  return (
    <>
      <JsonLd data={innerPageLd({ name: "Contact", description: contactPage.metaDescription, path: "/contact" })} />
      <PageHero title={contactPage.title} intro={contactPage.intro} />

      <Container className="group/contact grid gap-16 pt-12 pb-20 sm:pt-20 sm:pb-28 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-20 xl:gap-28">
        <div className="min-w-0">
          <ContactForm honeypotName={CONTACT_HONEYPOT_FIELD} />
        </div>

        <aside aria-labelledby="next-title" className="min-w-0 lg:sticky lg:top-[calc(var(--nav-h)+1.5rem)] lg:self-start">
          <h2 id="next-title" className="font-serif text-title-lg text-balance text-ink">
            {contactNextSteps.title}
          </h2>
          <Steps steps={contactNextSteps.steps} layout="list" className="mt-6" />

          {/* without an email the prompt is all this block holds, so the whole block hides with it */}
          <div className={cx("mt-6 border-t border-line pt-6", email ? undefined : HIDE_WITH_QUOTE)}>
            {email ? (
              <p className="text-lg font-medium break-all text-ink">
                <a
                  href={`mailto:${email}`}
                  className="rounded-sm underline decoration-ink/25 underline-offset-[5px] hover:decoration-ink"
                >
                  {email}
                </a>
              </p>
            ) : null}
            <div className={cx(email ? "mt-6" : undefined, HIDE_WITH_QUOTE)}>
              <p className="text-[0.9375rem] leading-relaxed text-pretty text-muted">{contactNextSteps.auditPrompt.body}</p>
              <Button href={contactNextSteps.auditPrompt.cta.href} variant="link" icon="arrow-right" className="mt-3">
                {contactNextSteps.auditPrompt.cta.label}
              </Button>
            </div>
          </div>
        </aside>
      </Container>
    </>
  );
}
