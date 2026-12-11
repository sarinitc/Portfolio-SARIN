import { useTranslations } from "next-intl";

import { ArrowRight } from "lucide-react";

import { Link } from "@/i18n/navigation";

import { projects } from "@/data/projects";

import { ProjectCard } from "@/components/common/project-card";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { Container } from "@/components/layout/container";

export function Projects() {
  const t = useTranslations("Sections.projects");
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 4);
  const visibleProjects = featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 4);

  if (visibleProjects.length === 0) return null;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="portfolio-section scroll-mt-24"
    >
      <Container>
        <Reveal className="mx-auto max-w-2xl">
          <SectionHeading
            id="projects-heading"
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
            align="center"
          />
        </Reveal>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <li key={project.slug} className="h-full">
              <Reveal delay={index * 0.05} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-9 flex justify-center">
          <Link
            href="/projects"
            className="group border-border/80 bg-card/60 text-foreground hover:border-primary/40 hover:bg-primary/5 hover:text-primary focus-visible:ring-ring focus-visible:ring-offset-background inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold shadow-sm backdrop-blur transition-all duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:hover:translate-y-0"
          >
            {t("viewAll")}
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0"
              aria-hidden="true"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}
