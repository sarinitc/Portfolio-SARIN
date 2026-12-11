"use client";

import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";

import { type LucideIcon, Monitor, Moon, Sun } from "lucide-react";

import { useMounted } from "@/hooks/use-mounted";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type ThemeOption = {
  value: "light" | "dark" | "system";
  icon: LucideIcon;
  labelKey: "light" | "dark" | "system";
};

const themeOptions: ThemeOption[] = [
  { value: "light", icon: Sun, labelKey: "light" },
  { value: "dark", icon: Moon, labelKey: "dark" },
  { value: "system", icon: Monitor, labelKey: "system" },
];

export function ThemeSwitcher() {
  const t = useTranslations("Theme");
  const { theme, setTheme, resolvedTheme } = useTheme();
  const mounted = useMounted();

  const activeTheme = mounted ? (theme ?? "system") : "system";
  const TriggerIcon = mounted && resolvedTheme === "dark" ? Moon : Sun;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon-lg"
          className="hover:bg-primary/10 hover:text-primary size-8 rounded-full transition-colors"
          aria-label={t("toggle")}
          title={t("toggle")}
        >
          <TriggerIcon className="size-4" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuLabel>{t("label")}</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={activeTheme} onValueChange={setTheme}>
          {themeOptions.map(({ value, icon: Icon, labelKey }) => (
            <DropdownMenuRadioItem key={value} value={value} className="gap-2">
              <Icon className="text-muted-foreground size-4" aria-hidden="true" />
              {t(labelKey)}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
