"use client";

import type { ReactNode } from "react";

import { motion, useReducedMotion } from "motion/react";

import { useMounted } from "@/hooks/use-mounted";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const mounted = useMounted();
  // Gate the client-only media query behind hydration so the server and the
  // first client render produce identical markup.
  const shouldReduceMotion = mounted && Boolean(prefersReducedMotion);

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.5,
        delay: shouldReduceMotion ? 0 : delay,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
}
