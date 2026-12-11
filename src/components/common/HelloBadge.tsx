"use client";

import { useState } from "react";

import { useTranslations } from "next-intl";
import Image from "next/image";

import { cn } from "@/lib/utils";

import { profile, profileAvatarSrc } from "@/data/profile";

type HelloBadgeProps = {
  className?: string;
};

function getInitials(name: string) {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "CS"
  );
}

/**
 * Hero greeting pill with the profile photo inside a teal ring.
 */
export function HelloBadge({ className }: HelloBadgeProps) {
  const t = useTranslations("Hero");
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const avatarSrc = profile.avatar ?? profileAvatarSrc;
  const initials = getInitials(profile.name);
  const showAvatar = Boolean(avatarSrc) && failedSrc !== avatarSrc;

  return (
    <div className={cn("inline-flex flex-col items-center", className)}>
      <Image
        src="/images/Live chatbot (1).svg"
        alt=""
        width={80}
        height={80}
        unoptimized
        className="pointer-events-none -mb-1 size-16 select-none object-contain sm:size-20"
      />
      <span className="inline-flex rounded-full border border-teal-200/80 bg-card/90 p-1.5 shadow-sm backdrop-blur transition-shadow duration-300 hover:shadow-md dark:border-teal-400/20 dark:bg-card/80">
        <span className="inline-flex items-center gap-3 pr-4">
          <span className="relative inline-flex shrink-0 rounded-full ring-2 ring-teal-500 ring-offset-2 ring-offset-background dark:ring-teal-400">
            <span className="bg-muted relative inline-flex size-12 items-center justify-center overflow-hidden rounded-full">
              {showAvatar ? (
                <Image
                  src={avatarSrc}
                  alt={t("avatarAlt")}
                  width={96}
                  height={96}
                  sizes="48px"
                  priority
                  className="size-12 rounded-full object-cover object-[center_20%]"
                  onError={() => setFailedSrc(avatarSrc)}
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="bg-primary/10 text-primary grid size-12 place-items-center rounded-full text-sm font-bold tracking-tight"
                >
                  {initials}
                </span>
              )}
            </span>
          </span>

          <span className="text-foreground text-sm font-semibold sm:text-[15px]">
            {t("greeting")}
          </span>
        </span>
      </span>
    </div>
  );
}
