"use client";

import { useTranslations } from "next-intl";

import {
  Award,
  Circle,
  FolderCode,
  Home,
  Layers3,
  type LucideIcon,
  Mail,
  Menu,
  UserRound,
} from "lucide-react";

import { usePathname, useRouter } from "@/i18n/navigation";

import { cn } from "@/lib/utils";

import type { NavItem } from "@/types/portfolio";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const menuIcons: Record<string, LucideIcon> = {
  home: Home,
  about: UserRound,
  services: Layers3,
  projects: FolderCode,
  certificates: Award,
  contact: Mail,
};

type MobileMenuProps = {
  items: NavItem[];
};

export function MobileMenu({ items }: MobileMenuProps) {
  const t = useTranslations("Nav");
  const pathname = usePathname();
  const router = useRouter();

  const activeId = pathname.startsWith("/projects") ? "projects" : pathname === "/" ? "home" : "";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon-lg"
          className="size-10 rounded-full"
          aria-label={t("openMenu")}
        >
          <Menu className="size-4.5" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="border-border/80 bg-card/95 w-60 rounded-2xl p-2 shadow-lg backdrop-blur-xl"
      >
        <DropdownMenuLabel className="text-muted-foreground px-3 pt-1 pb-2 text-[11px] font-semibold tracking-[0.18em] uppercase">
          {t("menu")}
        </DropdownMenuLabel>
        {items.map((item) => {
          const Icon = menuIcons[item.id] ?? Circle;
          const isActive = item.id === activeId;

          return (
            <DropdownMenuItem
              key={item.id}
              aria-current={isActive ? "page" : undefined}
              onSelect={() => router.push(item.href)}
              className={cn(
                "gap-2.5 rounded-xl px-3 py-2.5",
                isActive && "bg-accent text-accent-foreground",
              )}
            >
              <Icon
                className={cn("size-4", isActive ? "text-primary" : "text-muted-foreground")}
                aria-hidden="true"
              />
              <span className="font-medium">{t(item.labelKey)}</span>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
