"use client";

import { useTranslations } from "next-intl";

import { ArrowUp } from "lucide-react";

import { useScroll } from "@/hooks/use-scroll";

import { Button } from "@/components/ui/button";

export function BackToTop() {
  const t = useTranslations("Common");
  const { isScrolled } = useScroll(480);

  if (!isScrolled) {
    return null;
  }

  function scrollToTop() {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }

  return (
    <Button
      type="button"
      size="icon-lg"
      onClick={scrollToTop}
      aria-label={t("backToTop")}
      title={t("backToTop")}
      className="fixed right-6 bottom-6 z-40 rounded-full shadow-lg"
    >
      <ArrowUp className="size-4" aria-hidden="true" />
    </Button>
  );
}
