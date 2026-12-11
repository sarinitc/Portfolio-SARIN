import { useLocale, useTranslations } from "next-intl";

import type { Locale } from "@/i18n/routing";

import { certificates } from "@/data/certificates";

import { CertificateCard } from "@/components/common/certificate-card";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { Container } from "@/components/layout/container";

function formatIssuedAt(value: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(value));
}

export function Certificates() {
  const locale = useLocale() as Locale;
  const t = useTranslations("Sections.certificates");
  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="portfolio-section scroll-mt-24"
    >
      <Container>
        <Reveal className="mx-auto max-w-2xl">
          <SectionHeading
            id="certificates-heading"
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
            align="center"
          />
        </Reveal>
        <div className="mx-auto mt-10 grid max-w-6xl gap-5 sm:mt-12 md:grid-cols-2 xl:grid-cols-3">
          {certificates.map((c) => (
            <Reveal key={c.id} className="h-full">
              <CertificateCard
                certificate={c}
                issuedAtLabel={c.issuedAt ? formatIssuedAt(c.issuedAt, locale) : undefined}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
