import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";

import { getLanguageAlternates, getLocalizedUrl } from "@/config/site";

import { routing } from "@/i18n/routing";

export async function generateMetadata(
  props: LayoutProps<"/[locale]/projects">,
): Promise<Metadata> {
  const { locale } = await props.params;

  if (!hasLocale(routing.locales, locale)) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: "Projects" });

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: getLocalizedUrl(locale, "/projects"),
      languages: getLanguageAlternates("/projects"),
    },
    openGraph: {
      type: "website",
      title: t("title"),
      description: t("description"),
      url: getLocalizedUrl(locale, "/projects"),
      locale,
    },
  };
}

export default function ProjectsLayout({ children }: LayoutProps<"/[locale]/projects">) {
  return <>{children}</>;
}
