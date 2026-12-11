import { Suspense } from "react";

import { useTranslations } from "next-intl";

import { Code2 } from "lucide-react";

import { Link } from "@/i18n/navigation";

import { profile } from "@/data/profile";

import { LanguageSwitcher } from "@/components/common/language-switcher";
import { ThemeSwitcher } from "@/components/common/theme-switcher";
import { Container } from "@/components/layout/container";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { NavLinks } from "@/components/layout/nav-links";
import { navigation } from "@/data/navigation";

function LanguageSwitcherFallback() {
  return <span aria-hidden="true" className="bg-muted/60 size-8 animate-pulse rounded-full" />;
}

function NavLinksFallback() {
  return (
    <span aria-hidden="true" className="bg-muted/50 hidden h-8 w-64 animate-pulse rounded-full lg:block" />
  );
}

function MobileMenuFallback() {
  return (
    <span
      aria-hidden="true"
      className="bg-muted/50 grid size-10 animate-pulse place-items-center rounded-full lg:hidden"
    />
  );
}

export function Navbar() {
  const t = useTranslations("Nav");
  const hero = useTranslations("Hero");

  return (
    <header className="border-border/70 bg-background/85 supports-[backdrop-filter]:bg-background/75 sticky top-0 z-50 w-full border-b backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-3">
        <Link
          href="/"
          aria-label={t("home")}
          className="group focus-visible:ring-ring focus-visible:ring-offset-background flex min-w-0 items-center gap-2.5 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
        >
          <span className="bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground grid size-9 shrink-0 place-items-center rounded-xl transition-colors duration-200">
            <Code2 className="size-4" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold tracking-tight text-foreground sm:text-[15px]">
              {profile.name}
            </span>
            <span className="text-muted-foreground hidden text-[10px] font-medium tracking-[0.16em] uppercase sm:block">
              {hero("role")}
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <Suspense fallback={<NavLinksFallback />}>
            <NavLinks />
          </Suspense>

          <div className="border-border/70 bg-card/70 flex items-center gap-0.5 rounded-full border p-1 shadow-sm">
            <Suspense fallback={<LanguageSwitcherFallback />}>
              <LanguageSwitcher />
            </Suspense>
            <ThemeSwitcher />
          </div>

          <div className="lg:hidden">
            <Suspense fallback={<MobileMenuFallback />}>
              <MobileMenu items={navigation} />
            </Suspense>
          </div>
        </div>
      </Container>
    </header>
  );
}
