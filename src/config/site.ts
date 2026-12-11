const FALLBACK_SITE_URL = "http://localhost:3000";

export const locales = ["en", "km"] as const;
export const defaultLocale = "en";

export type SiteLocale = (typeof locales)[number];

function resolveSiteUrl(): string {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (configuredUrl) {
    return configuredUrl.replace(/\/+$/, "");
  }

  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  return FALLBACK_SITE_URL;
}

export const siteConfig = {
  name: "Cheav Sarin",
  role: "Junior Full-Stack Developer",
  focus: "Java & Spring Boot · Full-Stack Development",
  location: "Phnom Penh, Cambodia",
  url: resolveSiteUrl(),
  locales,
  defaultLocale,
} as const;

export function getLocalizedUrl(locale: SiteLocale, pathname = "/"): string {
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;

  return new URL(`/${locale}${normalizedPath}`, siteConfig.url).toString();
}

/** Builds the `hreflang` alternate map used by page metadata. */
export function getLanguageAlternates(pathname = "/"): Record<SiteLocale, string> {
  return Object.fromEntries(
    locales.map((locale) => [locale, getLocalizedUrl(locale, pathname)]),
  ) as Record<SiteLocale, string>;
}
