import { useLocale, useTranslations } from "next-intl";

import { CalendarDays, GraduationCap } from "lucide-react";

import type { Locale } from "@/i18n/routing";

import { education } from "@/data/education";

import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { Container } from "@/components/layout/container";

export function Education() {
  const locale = useLocale() as Locale;
  const t = useTranslations("Sections.education");
  const common = useTranslations("Common");

  if (education.length === 0) return null;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="portfolio-section scroll-mt-24"
    >
      <Container>
        <Reveal className="mx-auto max-w-2xl">
          <SectionHeading
            id="education-heading"
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
            align="center"
          />
        </Reveal>

        <ol className="mx-auto mt-10 grid max-w-5xl gap-4 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
          {education.map((item, index) => (
            <li key={item.id} className="h-full">
              <Reveal delay={index * 0.05} className="h-full">
                <article className="portfolio-card flex h-full flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="icon-tile">
                      <GraduationCap className="size-5" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="chip gap-1.5">
                      <CalendarDays className="size-3.5" aria-hidden="true" />
                      <time dateTime={String(item.startYear)}>{item.startYear}</time>
                      <span aria-hidden="true">–</span>
                      {item.endYear ? (
                        <time dateTime={String(item.endYear)}>{item.endYear}</time>
                      ) : (
                        common("present")
                      )}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base leading-snug font-semibold tracking-tight">
                    {item.degree[locale]}
                  </h3>
                  <p className="text-primary mt-1.5 text-sm font-medium">{item.institution}</p>

                  {item.field ? (
                    <p className="text-muted-foreground mt-4 text-sm font-medium">
                      {item.field[locale]}
                    </p>
                  ) : null}

                  {item.description ? (
                    <p className="text-muted-foreground mt-2 text-sm leading-6">
                      {item.description[locale]}
                    </p>
                  ) : null}
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
