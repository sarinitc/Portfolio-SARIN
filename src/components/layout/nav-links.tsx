"use client";

import { useEffect, useState } from "react";

import { useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";

import { cn } from "@/lib/utils";

import { navigation } from "@/data/navigation";

const homeSections = ["home", "about", "services", "certificates", "contact"] as const;

export function NavLinks() {
  const t = useTranslations("Nav");
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const elements = homeSections
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.2, 0.5, 0.8],
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [pathname]);

  const activeId = pathname.startsWith("/projects")
    ? "projects"
    : pathname === "/"
      ? activeSection
      : "";

  return (
    <nav aria-label={t("primary")} className="hidden items-center gap-1 lg:flex">
      {navigation.map((item) => {
        const isActive = item.id === activeId;

        return (
          <Link
            key={item.id}
            href={item.href}
            aria-current={isActive ? (item.id === "projects" ? "page" : "location") : undefined}
            className={cn(
              "text-muted-foreground hover:bg-muted/70 hover:text-foreground focus-visible:ring-ring rounded-full px-3 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none",
              isActive && "bg-muted/70 text-foreground",
            )}
          >
            {t(item.labelKey)}
          </Link>
        );
      })}
    </nav>
  );
}
