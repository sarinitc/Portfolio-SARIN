import { useTranslations } from "next-intl";

import { ArrowDown, Download, Mail, MapPin } from "lucide-react";

import { profile, profileCvSrc, socialLinks } from "@/data/profile";

import { FadeIn } from "@/components/common/fade-in";
import { HeroTextReplay } from "@/components/common/hero-text-replay";
import { SocialLinks } from "@/components/common/social-links";
import { Stats } from "@/components/common/Stats";
import { TypingAnimation } from "@/components/common/typing-animation";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import * as motion from "motion/react-client";

export function Hero() {
  const t = useTranslations("Hero");

  const nameParts = t("name").trim().split(/\s+/);
  const lastName = nameParts.length > 1 ? nameParts.pop() : undefined;
  const firstName = nameParts.join(" ");

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden pt-14 pb-10 sm:pt-20 sm:pb-14 lg:pt-24 lg:pb-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-primary/[0.05] absolute -top-24 right-[8%] size-[28rem] rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-[6%] size-[18rem] rounded-full bg-teal-400/[0.05] blur-3xl dark:bg-teal-400/[0.08]" />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 xl:gap-16">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <FadeIn>
              <p className="eyebrow">{t("greeting")}</p>
            </FadeIn>

            <HeroTextReplay>
              <FadeIn delay={0.08}>
                <h1
                  id="hero-heading"
                  className="font-heading mt-5 text-[clamp(2.25rem,8vw,4.5rem)] leading-[1.04] font-bold tracking-[-0.035em] text-balance text-foreground"
                >
                  {firstName}
                  {lastName ? <span className="text-primary"> {lastName}</span> : null}
                </h1>
              </FadeIn>

              <FadeIn delay={0.14} className="w-full">
                <p className="text-muted-foreground mt-4 text-lg font-medium sm:text-xl">
                  <TypingAnimation words={[t("role")]} />
                </p>
                <p className="text-muted-foreground mx-auto mt-4 max-w-xl text-sm leading-7 sm:text-base lg:mx-0">
                  {t("tagline")}
                </p>
              </FadeIn>

              <FadeIn delay={0.2} className="w-full">
                <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm lg:justify-start">
                  <span className="text-foreground inline-flex items-center gap-2 font-medium">
                    <span className="relative flex size-2">
                      <span className="bg-primary absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:animate-none" />
                      <span className="bg-primary relative inline-flex size-2 rounded-full" />
                    </span>
                    {t("availability")}
                  </span>
                  <span className="text-muted-foreground inline-flex items-center gap-1.5">
                    <MapPin className="text-primary size-4" aria-hidden="true" />
                    {t("location")}
                  </span>
                </div>
              </FadeIn>
            </HeroTextReplay>

            <FadeIn delay={0.28} className="w-full">
              <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                <Button
                  asChild
                  size="lg"
                  className="h-11 rounded-full px-6 text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md motion-reduce:hover:translate-y-0"
                >
                  <a href="#contact">
                    <Mail className="size-4" aria-hidden="true" />
                    {t("hireMe")}
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-11 rounded-full px-6 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/5 hover:text-primary motion-reduce:hover:translate-y-0"
                >
                  <a href={profile.cvUrl ?? profileCvSrc} download="CHEAV SARIN_cv.pdf">
                    <Download className="size-4" aria-hidden="true" />
                    {t("downloadResume")}
                  </a>
                </Button>
              </div>
            </FadeIn>

            <FadeIn delay={0.36} className="w-full">
              <SocialLinks
                links={socialLinks}
                label={t("socialLabel")}
                className="mt-8 justify-center lg:justify-start"
              />
            </FadeIn>
          </div>

          <div className="relative mx-auto w-full max-w-[32rem] lg:mx-0 lg:max-w-none lg:justify-self-end">
            <FadeIn delay={0.18} distance={24}>
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="from-primary/10 absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-b via-transparent to-transparent blur-2xl"
                />
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, y: [0, -10, 0] }}
                  transition={{
                    opacity: { duration: 0.7 },
                    y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                  }}
                  className="portfolio-card overflow-hidden p-4 sm:p-6"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- SVG illustration loaded directly for reliable rendering. */}
                  <img
                    src="/images/Programming.svg"
                    alt={t("illustrationLabel")}
                    className="mx-auto aspect-[5/4] w-full max-w-[30rem] select-none object-contain"
                    loading="eager"
                    decoding="async"
                  />
                </motion.div>
              </div>
            </FadeIn>
          </div>
        </div>

        <FadeIn delay={0.44} className="mt-12 sm:mt-14">
          <Stats />
        </FadeIn>

        <FadeIn delay={0.52} className="mt-10 flex justify-center sm:mt-12">
          <a
            href="#about"
            aria-label={t("scrollToAbout")}
            className="group text-muted-foreground hover:text-primary focus-visible:ring-ring focus-visible:ring-offset-background inline-flex flex-col items-center gap-2 rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <span className="text-[11px] font-medium tracking-[0.2em] uppercase">
              {t("scrollToAbout")}
            </span>
            <span className="border-border bg-card group-hover:border-primary/40 inline-flex size-10 items-center justify-center rounded-full border shadow-sm transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-md motion-safe:animate-bounce motion-reduce:group-hover:translate-y-0">
              <ArrowDown className="size-4" aria-hidden="true" />
            </span>
          </a>
        </FadeIn>
      </Container>
    </section>
  );
}
