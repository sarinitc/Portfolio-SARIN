import { useTranslations } from "next-intl";
import Image from "next/image";

import { Download, Trophy } from "lucide-react";

import { aboutStats } from "@/data/about";
import { profile, profileCvSrc } from "@/data/profile";

import { Reveal } from "@/components/common/reveal";
import { StatItem } from "@/components/common/StatItem";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export function AboutSection() {
  const t = useTranslations("About");

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="portfolio-section scroll-mt-24"
    >
      <Container className="grid items-center gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">
        <Reveal delay={0.08} className="order-2 w-full md:order-1">
          <div className="portfolio-card mx-auto max-w-[30rem] overflow-hidden p-4 sm:p-6">
            <Image
              src="/images/Call Center Support Lottie Animation.svg"
              alt={t("illustrationAlt")}
              unoptimized
              width={500}
              height={500}
              sizes="(min-width: 1024px) 30rem, (min-width: 768px) 45vw, min(100vw - 2rem, 30rem)"
              className="mx-auto h-auto w-full object-contain"
            />
          </div>
        </Reveal>

        <Reveal className="order-1 w-full md:order-2">
          <p className="eyebrow">{t("profileLabel")}</p>
          <h2 id="about-heading" className="section-title mt-4">
            {t("title")}
          </h2>
          <p className="text-muted-foreground mt-4 max-w-prose text-sm leading-7 sm:text-base">
            {t("description")}
          </p>

          <ul
            aria-label={t("statsLabel")}
            className="border-border/70 bg-card/60 mt-8 grid grid-cols-3 gap-2 rounded-2xl border p-2 sm:p-3"
          >
            {aboutStats.map((stat) => (
              <li key={stat.id}>
                <StatItem value={stat.value} label={t(`stats.${stat.labelKey}`)} />
              </li>
            ))}
          </ul>

          <p className="text-muted-foreground mt-5 flex max-w-prose items-start gap-3 text-sm leading-6">
            <span className="icon-tile mt-0.5 size-8 rounded-lg">
              <Trophy className="size-3.5" aria-hidden="true" />
            </span>
            <span>{t("award")}</span>
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-11 rounded-full px-6 text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md motion-reduce:hover:translate-y-0"
            >
              <a href={profile.cvUrl ?? profileCvSrc} download="CHEAV SARIN_cv.pdf">
                <Download className="size-4" aria-hidden="true" />
                {t("downloadResume")}
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-11 rounded-full px-6 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/5 hover:text-primary motion-reduce:hover:translate-y-0"
            >
              <a href="#contact">{t("hireMe")}</a>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
