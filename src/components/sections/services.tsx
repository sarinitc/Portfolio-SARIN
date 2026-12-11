import { useTranslations } from "next-intl";

import { services } from "@/data/services";

import { ServiceCard } from "@/components/common/ServiceCard";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { Container } from "@/components/layout/container";

export function Services() {
  const t = useTranslations("Services");

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="portfolio-section relative scroll-mt-24 overflow-hidden"
    >
      <Container className="relative">
        <Reveal className="mx-auto max-w-2xl">
          <SectionHeading
            id="services-heading"
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
            align="center"
          />
        </Reveal>

        <ul className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {services.map((service, index) => (
            <li key={service.id} className="h-full">
              <Reveal delay={index * 0.04} className="h-full">
                <ServiceCard
                  icon={service.icon}
                  title={t(`items.${service.id}.title`)}
                  description={t(`items.${service.id}.description`)}
                  technologies={service.technologies}
                />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
