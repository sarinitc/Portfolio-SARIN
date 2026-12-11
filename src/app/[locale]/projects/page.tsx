import { useTranslations } from "next-intl";

import { FolderOpen } from "lucide-react";

import { Link } from "@/i18n/navigation";

import { projects } from "@/data/projects";

import { ProjectCard } from "@/components/common/project-card";
import { SectionHeading } from "@/components/common/section-heading";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export default function ProjectsPage() {
  const t = useTranslations("Projects");

  return (
    <section aria-labelledby="projects-page-heading" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          id="projects-page-heading"
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
          align="center"
          as="h1"
        />

        {projects.length > 0 ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="border-border bg-surface/50 mt-12 flex flex-col items-center rounded-2xl border border-dashed px-6 py-16 text-center">
            <span className="bg-muted text-muted-foreground grid size-12 place-items-center rounded-full">
              <FolderOpen className="size-5" aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-lg font-semibold">{t("emptyTitle")}</h2>
            <p className="text-muted-foreground mt-2 max-w-md text-sm leading-7">
              {t("emptyDescription")}
            </p>
            <Button asChild variant="outline" className="mt-6 rounded-full">
              <Link href="/">{t("backHome")}</Link>
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
