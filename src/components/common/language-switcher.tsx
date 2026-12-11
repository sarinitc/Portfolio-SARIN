"use client";

import { useTransition } from "react";

import { useLocale, useTranslations } from "next-intl";

import { usePathname, useRouter } from "@/i18n/navigation";
import { type Locale, routing } from "@/i18n/routing";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function FlagEn({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 513 342" className={className} aria-hidden="true">
      <path fill="#FFF" d="M0 0h513v342H0z" />
      <path
        d="M0 0h513v26.3H0zm0 52.6h513v26.3H0zm0 52.6h513v26.3H0zm0 52.6h513v26.3H0zm0 52.7h513v26.3H0zm0 52.6h513v26.3H0zm0 52.6h513V342H0z"
        fill="#D80027"
      />
      <path fill="#2E52B2" d="M0 0h256.5v184.1H0z" />
      <path
        d="m47.8 138.9-4-12.8-4.4 12.8H26.2l10.7 7.7-4 12.8 10.9-7.9 10.6 7.9-4.1-12.8 10.9-7.7zm56.3 0-4.1-12.8-4.2 12.8H82.6l10.7 7.7-4 12.8 10.7-7.9 10.8 7.9-4-12.8 10.7-7.7zm56.5 0-4.3-12.8-4 12.8h-13.5l11 7.7-4.2 12.8 10.7-7.9 11 7.9-4.2-12.8 10.7-7.7zm56.2 0-4-12.8-4.2 12.8h-13.3l10.8 7.7-4 12.8 10.7-7.9 10.8 7.9-4.3-12.8 11-7.7zM100 75.3l-4.2 12.8H82.6L93.3 96l-4 12.6 10.7-7.8 10.8 7.8-4-12.6 10.7-7.9h-13.4zm-56.2 0-4.4 12.8H26.2L36.9 96l-4 12.6 10.9-7.8 10.6 7.8L50.3 96l10.9-7.9H47.8zm112.5 0-4 12.8h-13.5l11 7.9-4.2 12.6 10.7-7.8 11 7.8-4.2-12.6 10.7-7.9h-13.2zm56.5 0-4.2 12.8h-13.3l10.8 7.9-4 12.6 10.7-7.8 10.8 7.8-4.3-12.6 11-7.9h-13.5zm-169-50.6-4.4 12.6H26.2l10.7 7.9-4 12.7L43.8 50l10.6 7.9-4.1-12.7 10.9-7.9H47.8zm56.2 0-4.2 12.6H82.6l10.7 7.9-4 12.7L100 50l10.8 7.9-4-12.7 10.7-7.9h-13.4zm56.3 0-4 12.6h-13.5l11 7.9-4.2 12.7 10.7-7.9 11 7.9-4.2-12.7 10.7-7.9h-13.2zm56.5 0-4.2 12.6h-13.3l10.8 7.9-4 12.7 10.7-7.9 10.8 7.9-4.3-12.7 11-7.9h-13.5z"
        fill="#FFF"
      />
    </svg>
  );
}

function FlagKm({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 900 600" className={className} aria-hidden="true">
      <path fill="#032ea1" d="M0 0h900v600H0z" />
      <path fill="#e00025" d="M0 150h900v300H0z" />
      <path
        fill="#fff"
        d="M450 185l18 30 18-30 18 30 18-30 18 30v30h30v30h30v40h-264v-40h30v-30h30v-30l18 30 18-30 18 30zm-135 165h270v35H315zm-15 45h300v25H300z"
      />
    </svg>
  );
}

const localeFlags: Record<Locale, typeof FlagEn> = {
  en: FlagEn,
  km: FlagKm,
};

export function LanguageSwitcher() {
  const t = useTranslations("Language");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function changeLocale(nextLocale: Locale) {
    if (nextLocale === locale) {
      return;
    }

    const nextHref =
      typeof window === "undefined"
        ? pathname
        : `${pathname}${window.location.search}${window.location.hash}`;

    startTransition(() => {
      router.replace(nextHref, { locale: nextLocale });
    });
  }

  const Flag = localeFlags[locale] ?? FlagEn;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon-lg"
          className={cn(
            "hover:bg-primary/10 size-8 rounded-full transition-colors",
            isPending && "opacity-60",
          )}
          aria-label={t("switch")}
          title={t("switch")}
          aria-busy={isPending}
        >
          <Flag className="size-5 overflow-hidden rounded-[2px] shadow-sm" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuLabel>{t("label")}</DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={locale}
          onValueChange={(value) => changeLocale(value as Locale)}
        >
          {routing.locales.map((option) => {
            const OptionFlag = localeFlags[option];
            return (
              <DropdownMenuRadioItem key={option} value={option} className="gap-2">
                <OptionFlag
                  className="h-3.5 w-5 overflow-hidden rounded-[2px]"
                  aria-hidden="true"
                />
                {t(option)}
              </DropdownMenuRadioItem>
            );
          })}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
