import { siteConfig } from "@/config/site";

import type { Profile, SocialLink } from "@/types/portfolio";

function readOptionalEnv(value: string | undefined): string | undefined {
  const normalized = value?.trim();

  return normalized ? normalized : undefined;
}

const contactEmail =
  readOptionalEnv(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ?? "cheavsaren65@gmail.com";

/** Opens Gmail's web composer; falls back to a regular mail client if needed. */
const contactEmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}`;
const contactPhone = readOptionalEnv(process.env.NEXT_PUBLIC_CONTACT_PHONE) ?? "071 872 1553";

/** Default avatar used by the hero when no env override is configured. */
export const profileAvatarSrc = "/images/profile/image.png";

/** Default résumé served from the public projects directory. */
export const profileCvSrc = "/projects/CHEAV SARIN_CV.pdf";

/**
 * Contact details are optional. Rows for email and phone are hidden
 * automatically when the matching value is not configured.
 */
export const profile: Profile = {
  name: siteConfig.name,
  role: siteConfig.role,
  focus: siteConfig.focus,
  location: siteConfig.location,
  avatar: readOptionalEnv(process.env.NEXT_PUBLIC_PROFILE_AVATAR),
  email: contactEmail,
  phone: contactPhone,
  cvUrl: readOptionalEnv(process.env.NEXT_PUBLIC_CV_URL) ?? profileCvSrc,
  contactHref: readOptionalEnv(process.env.NEXT_PUBLIC_CONTACT_URL),
};

/**
 * Single source of truth for social URLs.
 * Environment variables take priority when configured; otherwise the defaults below are used.
 */
export const socialLinks: SocialLink[] = [
  {
    id: "github",
    icon: "github",
    href: readOptionalEnv(process.env.NEXT_PUBLIC_GITHUB_URL) ?? "https://github.com/sarinitc",
  },
  {
    id: "linkedin",
    icon: "linkedin",
    href:
      readOptionalEnv(process.env.NEXT_PUBLIC_LINKEDIN_URL) ??
      "https://www.linkedin.com/in/cheav-saren-543928302/",
  },
  {
    id: "facebook",
    icon: "facebook",
    href:
      readOptionalEnv(process.env.NEXT_PUBLIC_FACEBOOK_URL) ??
      "https://web.facebook.com/cheav.sarin.2025",
  },
  {
    id: "telegram",
    icon: "telegram",
    href: readOptionalEnv(process.env.NEXT_PUBLIC_TELEGRAM_URL) ?? "https://t.me/cheavsarin",
  },
  {
    id: "email",
    icon: "email",
    href: contactEmailHref,
  },
];
