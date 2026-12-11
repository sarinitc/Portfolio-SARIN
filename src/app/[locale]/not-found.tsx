import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const t = useTranslations("NotFound");
  return (
    <section className="py-24 sm:py-32">
      <Container className="max-w-xl text-center">
        <p className="text-primary text-sm font-semibold tracking-[0.2em] uppercase">404</p>
        <h1 className="mt-4 w-fit text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
          {t("title")}
        </h1>
        <p className="text-muted-foreground mt-4 text-pretty">{t("description")}</p>
        <Button asChild className="mt-8 rounded-full">
          <Link href="/">{t("backHome")}</Link>
        </Button>
      </Container>
    </section>
  );
}
