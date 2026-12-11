import { useTranslations } from "next-intl";
import { cacheLife } from "next/cache";

import { profile, socialLinks } from "@/data/profile";

import { SocialLinks } from "@/components/common/social-links";
import { Container } from "@/components/layout/container";

async function getCopyrightYear() {
  "use cache";
  cacheLife("max");

  return new Date().getFullYear();
}

function FooterContent({ year }: { year: number }) {
  const t = useTranslations("Footer");
  const hero = useTranslations("Hero");

  return (
    <footer className="border-border/70 border-t">
      <Container className="py-8 sm:py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="text-base font-semibold tracking-tight text-foreground">{profile.name}</p>
            <p className="text-muted-foreground text-sm">
              {hero("role")} · {hero("location")}
            </p>
            <SocialLinks links={socialLinks} label={t("socialLabel")} className="pt-1" />
          </div>

          <div className="text-muted-foreground space-y-1 text-sm sm:text-right">
            <p>{t("builtWith")}</p>
            <p>{t("rights", { year: String(year) })}</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export async function Footer() {
  const year = await getCopyrightYear();

  return <FooterContent year={year} />;
}
