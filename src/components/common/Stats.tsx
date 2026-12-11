"use client";

import { useEffect, useRef, useState } from "react";

import { useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";

import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";

const HERO_STATS = [
  { id: "projects", value: 10, suffix: "+", labelKey: "projects" },
  { id: "certificates", value: 5, suffix: "+", labelKey: "certificates" },
  { id: "yearsLearning", value: 2, suffix: "+", labelKey: "yearsLearning" },
] as const;

type StatCounterProps = {
  value: number;
  suffix?: string;
  label: string;
  start: boolean;
};

function StatCounter({ value, suffix = "", label, start }: StatCounterProps) {
  const prefersReducedMotion = useReducedMotion();
  const mounted = useMounted();
  // Client-only media query: keep it `false` until hydration finishes so the
  // server and first client render agree on the initial value.
  const shouldReduceMotion = mounted && Boolean(prefersReducedMotion);
  const [animatedValue, setAnimatedValue] = useState(0);
  const displayValue = shouldReduceMotion ? value : start ? animatedValue : 0;

  useEffect(() => {
    if (!start || shouldReduceMotion) return;

    let frame = 0;
    const duration = 1400;
    const startedAt = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedValue(Math.round(eased * value));
      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [start, shouldReduceMotion, value]);

  return (
    <div className="flex flex-col items-center px-2 py-2 text-center sm:px-4">
      <span className="text-primary text-xl font-bold tracking-tight tabular-nums sm:text-2xl">
        {displayValue}
        {suffix}
      </span>
      <span className="text-muted-foreground mt-1 text-[11px] leading-4 font-medium sm:text-xs">
        {label}
      </span>
    </div>
  );
}

type StatsProps = {
  className?: string;
};

export function Stats({ className }: StatsProps) {
  const t = useTranslations("Hero.stats");
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-label="Key stats"
      className={cn(
        "border-border/70 bg-card/70 divide-border/70 mx-auto grid w-full max-w-2xl grid-cols-3 gap-0 divide-x rounded-2xl border py-3 shadow-sm backdrop-blur-sm sm:py-4",
        className,
      )}
    >
      {HERO_STATS.map((stat) => (
        <StatCounter
          key={stat.id}
          value={stat.value}
          suffix={stat.suffix}
          label={t(stat.labelKey)}
          start={started}
        />
      ))}
    </div>
  );
}
