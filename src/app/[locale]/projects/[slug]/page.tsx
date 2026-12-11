import { Suspense } from "react";

import type { Metadata } from "next";
import { hasLocale, useLocale, useTranslations } from "next-intl";
import { notFound } from "next/navigation";

import { getLanguageAlternates, getLocalizedUrl } from "@/config/site";
import { ArrowLeft, ExternalLink } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { type Locale, routing } from "@/i18n/routing";

import { getProjectBySlug } from "@/data/projects";

import type { Project } from "@/types/portfolio";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export async function generateMetadata(
  props: PageProps<"/[locale]/projects/[slug]">,
): Promise<Metadata> {
  const { locale, slug } = await props.params;

  if (!hasLocale(routing.locales, locale)) {
    return {};
  }

  const project = getProjectBySlug(slug);

  if (!project) {
    return {};
  }

  const title = project.title[locale];
  const description = project.summary[locale];
  const path = `/projects/${slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: getLocalizedUrl(locale, path),
      languages: getLanguageAlternates(path),
    },
    openGraph: {
      type: "article",
      title,
      description,
      url: getLocalizedUrl(locale, path),
      locale,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

function ProjectDetailLoading() {
  return (
    <div className="py-20 sm:py-24" role="status" aria-busy="true">
      <Container className="max-w-3xl">
        <span className="sr-only">Loading</span>
        <div className="grid animate-pulse gap-5" aria-hidden="true">
          <div className="bg-muted h-5 w-28 rounded-full" />
          <div className="bg-muted h-12 w-2/3 rounded-2xl" />
          <div className="bg-muted h-5 w-full rounded-full" />
          <div className="bg-muted h-5 w-4/5 rounded-full" />
        </div>
      </Container>
    </div>
  );
}

function ProjectDetailContent({ project }: { project: Project }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("Projects");
  const description = project.description?.[locale] ?? project.summary[locale];

  return (
    <article className="py-20 sm:py-24">
      <Container className="max-w-3xl">
        <Button asChild variant="ghost" size="sm" className="-ml-3 rounded-full">
          <Link href="/projects">
            <ArrowLeft className="size-4" aria-hidden="true" />
            {t("backToProjects")}
          </Link>
        </Button>

        <p className="text-primary mt-8 text-sm font-medium">
          {t("project")} · {project.year}
        </p>
        <h1 className="mt-3 w-fit text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
          {project.title[locale]}
        </h1>
        <p className="text-muted-foreground mt-4 text-lg leading-8 text-pretty">
          {project.summary[locale]}
        </p>

        {project.role ? (
          <p className="text-muted-foreground mt-4 text-sm">{project.role[locale]}</p>
        ) : null}

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((technology) => (
            <span key={technology} className="chip">
              {technology}
            </span>
          ))}
        </div>

        <div className="border-border/70 mt-10 border-t pt-8">
          <p className="text-foreground/90 leading-8 text-pretty">{description}</p>
        </div>

        {project.links.length > 0 ? (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <Button key={link.href} asChild variant="outline" className="rounded-full">
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>
              </Button>
            ))}
          </div>
        ) : null}
      </Container>
    </article>
  );
}

async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailContent project={project} />;
}

export default function ProjectDetailPage(props: PageProps<"/[locale]/projects/[slug]">) {
  return (
    <Suspense fallback={<ProjectDetailLoading />}>
      <ProjectDetail params={props.params} />
    </Suspense>
  );
}
