import { useLocale, useTranslations } from "next-intl";

import type { Locale } from "@/i18n/routing";

import { skillGroups } from "@/data/skills";

import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { Container } from "@/components/layout/container";

export function Skills() {
  const locale = useLocale() as Locale;
  const t = useTranslations("Skills");
  const section = useTranslations("Sections.skills");

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="portfolio-section scroll-mt-24"
    >
      <Container>
        <Reveal className="w-full">
          <SectionHeading
            id="skills-heading"
            align="center"
            eyebrow={t("eyebrow")}
            title={section("title")}
            description={t("description")}
          />
        </Reveal>

        <div className="mt-5 flex flex-col gap-4">
          {skillGroups.map((group, index) => (
            <Reveal key={group.id} delay={index * 0.05}>
              <article
                aria-labelledby={`skill-${group.id}`}
                className="border-border/70 bg-card/85 grid gap-4 rounded-md border px-5 py-5 text-sm leading-[1.55] sm:grid-cols-[minmax(11rem,1fr)_3fr] sm:gap-6 sm:px-8"
              >
                <div>
                  <h3 id={`skill-${group.id}`} className="text-lg font-bold">
                    {group.title[locale]}
                  </h3>
                  <p className="text-primary mt-1">{group.subtitle[locale]}</p>
                  <p className="text-muted-foreground mt-2 text-xs">{t("technologies")}</p>
                  <ul className="mt-1 list-disc ps-4">
                    {group.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                </div>
                <ul aria-label={t("capabilities")} className="list-disc ps-4">
                  {group.capabilities.map((capability) => (
                    <li key={capability.en}>{capability[locale]}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
