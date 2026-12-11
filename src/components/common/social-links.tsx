import { useTranslations } from "next-intl";

import { Mail } from "lucide-react";

import { cn } from "@/lib/utils";

import type { SocialIcon, SocialLink } from "@/types/portfolio";

import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  TelegramIcon,
} from "@/components/common/brand-icons";

type SocialLinksProps = {
  links: SocialLink[];
  className?: string;
  label?: string;
};

function SocialIconMark({ icon, className }: { icon: SocialIcon; className: string }) {
  switch (icon) {
    case "github":
      return <GithubIcon className={className} />;
    case "linkedin":
      return <LinkedinIcon className={className} />;
    case "telegram":
      return <TelegramIcon className={className} />;
    case "facebook":
      return <FacebookIcon className={className} />;
    case "instagram":
      return <InstagramIcon className={className} />;
    case "email":
      return <Mail className={className} aria-hidden="true" />;
  }
}

export function SocialLinks({ links, className, label }: SocialLinksProps) {
  const t = useTranslations("Social");
  const configuredLinks = links.filter((link) => Boolean(link.href?.trim()));

  if (configuredLinks.length === 0) {
    return null;
  }

  return (
    <ul
      aria-label={label ?? t("label")}
      className={cn("flex flex-wrap items-center gap-3", className)}
    >
      {configuredLinks.map((link) => {
        const isExternal = /^https?:\/\//i.test(link.href);
        const linkLabel = link.label ?? t(link.icon);

        return (
          <li key={link.id} className="group/tooltip relative">
            <a
              href={link.href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              aria-label={linkLabel}
              title={linkLabel}
              className="group inline-flex size-11 items-center justify-center rounded-full border border-slate-300 bg-card text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:border-teal-500/60 hover:bg-teal-50 hover:text-teal-700 hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 dark:border-slate-600 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-teal-400/50 dark:hover:bg-teal-400/10 dark:hover:text-teal-300"
            >
              <SocialIconMark
                icon={link.icon}
                className="size-[18px] transition-transform duration-200 group-hover:scale-110 motion-reduce:group-hover:scale-100"
              />
            </a>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2 translate-y-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium whitespace-nowrap text-slate-700 opacity-0 shadow-sm transition-all duration-150 group-hover/tooltip:translate-y-0 group-hover/tooltip:opacity-100 group-focus-within/tooltip:translate-y-0 group-focus-within/tooltip:opacity-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              {linkLabel}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
