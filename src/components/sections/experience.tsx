import { useLocale, useTranslations } from "next-intl";

import { BriefcaseBusiness, CalendarDays } from "lucide-react";

import type { Locale } from "@/i18n/routing";

import { experience } from "@/data/experience";

import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { Container } from "@/components/layout/container";

function formatMonth(value: string, locale: Locale) {
  const [year, month] = value.split("-").map(Number);

  if (!year || !month) {
    return value;
  }

  return new Intl.DateTimeFormat(locale, { month: "short", year: "numeric" }).format(
    new Date(Date.UTC(year, month - 1, 1)),
  );
}

export function Experience() {
  const locale = useLocale() as Locale;
  const t = useTranslations("Sections.experience");
  const common = useTranslations("Common");

  if (experience.length === 0) return null;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="portfolio-section scroll-mt-24"
    >
      <Container>
        <Reveal className="mx-auto max-w-2xl">
          <SectionHeading
            id="experience-heading"
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
            align="center"
          />
        </Reveal>

        <ol className="mx-auto mt-10 grid max-w-5xl gap-4 sm:mt-12 md:grid-cols-2">
          {experience.map((item, index) => (
            <li key={item.id} className="h-full">
              <Reveal delay={index * 0.05} className="h-full">
                <article className="portfolio-card flex h-full flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="icon-tile">
                      <BriefcaseBusiness className="size-5" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="chip gap-1.5">
                      <CalendarDays className="size-3.5" aria-hidden="true" />
                      <time dateTime={item.startDate}>{formatMonth(item.startDate, locale)}</time>
                      <span aria-hidden="true">–</span>
                      {item.endDate ? (
                        <time dateTime={item.endDate}>{formatMonth(item.endDate, locale)}</time>
                      ) : (
                        common("present")
                      )}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base leading-snug font-semibold tracking-tight">
                    {item.role[locale]}
                  </h3>
                  <p className="text-primary mt-1.5 text-sm font-medium">{item.company}</p>

                  {item.description ? (
                    <p className="text-muted-foreground mt-4 text-sm leading-6">
                      {item.description[locale]}
                    </p>
                  ) : null}

                  {item.stack?.length ? (
                    <ul className="border-border/70 mt-5 flex flex-wrap gap-1.5 border-t pt-4">
                      {item.stack.map((technology) => (
                        <li key={technology} className="chip">
                          {technology}
                        </li>
                      ))}
                    </ul>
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
