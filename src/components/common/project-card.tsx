import { useLocale, useTranslations } from "next-intl";

import { ArrowUpRight, Code2 } from "lucide-react";

import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

import type { Project } from "@/types/portfolio";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations("Projects");

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group focus-visible:ring-ring focus-visible:ring-offset-background block h-full rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
    >
      <article className="portfolio-card flex h-full flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <span className="icon-tile">
            <Code2 className="size-5" strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="chip">{project.year}</span>
        </div>

        <h3 className="mt-5 text-base leading-snug font-semibold tracking-tight text-balance sm:text-lg">
          {project.title[locale]}
        </h3>
        {project.role ? (
          <p className="text-primary mt-1.5 text-xs font-medium">{project.role[locale]}</p>
        ) : null}

        <p className="text-muted-foreground mt-3 text-sm leading-6">{project.summary[locale]}</p>

        <div className="border-border/70 mt-auto flex flex-wrap gap-1.5 border-t pt-4">
          {project.stack.slice(0, 5).map((technology) => (
            <span key={technology} className="chip">
              {technology}
            </span>
          ))}
          {project.stack.length > 5 ? (
            <span className="chip">+{project.stack.length - 5}</span>
          ) : null}
        </div>

        <span className="text-primary mt-4 inline-flex items-center gap-1 text-sm font-medium">
          {t("viewProject")}
          <ArrowUpRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
            aria-hidden="true"
          />
        </span>
      </article>
    </Link>
  );
}
