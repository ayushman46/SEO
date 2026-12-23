import { services, servicesClosing, servicesPage } from "@/content/services";
import { JsonLd, innerPageLd, pageMetadata, serviceLd } from "@/lib/seo";
import { ClosingCta } from "@/components/pages/ClosingCta";
import { InPageNav } from "@/components/pages/InPageNav";
import { LastUpdated } from "@/components/pages/LastUpdated";
import { PageHero } from "@/components/pages/PageHero";
import { ServiceBlock } from "@/components/pages/ServiceBlock";
import { Container } from "@/components/ui/Container";

export const metadata = pageMetadata.services;

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          ...innerPageLd({ name: "Services", description: servicesPage.metaDescription, path: "/services" }),
          ...services.map(serviceLd),
        ]}
      />
      <PageHero title={servicesPage.title} intro={servicesPage.intro} />

      <Container className="grid gap-14 pt-14 pb-16 sm:pt-24 sm:pb-24 lg:grid-cols-[13.5rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)]">
        <InPageNav
          label="Services on this page"
          heading="Services"
          items={services.map((s) => ({ id: s.slug, label: s.name }))}
        />
        <div className="grid min-w-0 gap-14 sm:gap-16">
          {services.map((service) => (
            <ServiceBlock key={service.slug} service={service} />
          ))}
        </div>
      </Container>

      <ClosingCta
        title={servicesClosing.title}
        body={servicesClosing.body}
        primaryCta={servicesClosing.primaryCta}
        secondaryCta={servicesClosing.secondaryCta}
      />
      <LastUpdated />
    </>
  );
}
