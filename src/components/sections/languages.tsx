import { useTranslations } from "next-intl";

import { Languages as LanguagesIcon } from "lucide-react";

import { languages } from "@/data/languages";

import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { Container } from "@/components/layout/container";

export function Languages() {
  const t = useTranslations("Languages");
  const section = useTranslations("Sections.languages");

  return (
    <section
      id="languages"
      aria-labelledby="languages-heading"
      className="portfolio-section scroll-mt-24"
    >
      <Container>
        <Reveal className="mx-auto max-w-2xl">
          <SectionHeading
            id="languages-heading"
            eyebrow={section("eyebrow")}
            title={section("title")}
            description={section("description")}
            align="center"
          />
        </Reveal>

        <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
          {languages.map((language, index) => (
            <Reveal key={language.id} delay={index * 0.05} className="h-full">
              <article
                aria-labelledby={`language-${language.id}`}
                className="portfolio-card h-full p-5 sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="bg-primary/10 text-primary grid size-10 shrink-0 place-items-center rounded-xl text-xs font-bold tracking-wider">
                      {language.code}
                    </span>
                    <h3 id={`language-${language.id}`} className="text-lg font-bold">
                      {t(`items.${language.id}.name`)}
                    </h3>
                  </div>
                  <LanguagesIcon
                    className="text-primary/50 mt-1 size-4 shrink-0"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>

                <p className="text-muted-foreground mt-5 text-[11px] font-semibold tracking-[0.18em] uppercase">
                  {t("levelLabel")}
                </p>
                <p className="text-primary mt-1 text-sm font-semibold">
                  {t(`items.${language.id}.level`)}
                </p>
                <p className="text-muted-foreground mt-3 text-sm leading-7">
                  {t(`items.${language.id}.detail`)}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
