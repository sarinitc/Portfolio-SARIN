import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";

import { getLocalizedUrl } from "@/config/site";

import { routing } from "@/i18n/routing";

import { getProjectSlugs } from "@/data/projects";

const staticPaths = ["/", "/projects"] as const;

async function getLastModified() {
  "use cache";
  cacheLife("max");

  return new Date().toISOString();
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = await getLastModified();
  const projectPaths = getProjectSlugs().map((slug) => `/projects/${slug}`);
  const paths = [...staticPaths, ...projectPaths];

  return paths.flatMap((path) => {
    const languages = Object.fromEntries(
      routing.locales.map((locale) => [locale, getLocalizedUrl(locale, path)]),
    );

    return routing.locales.map((locale) => ({
      url: getLocalizedUrl(locale, path),
      lastModified,
      changeFrequency: path === "/" ? ("monthly" as const) : ("yearly" as const),
      priority: path === "/" ? 1 : 0.7,
      alternates: { languages },
    }));
  });
}
