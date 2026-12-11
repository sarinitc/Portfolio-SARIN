"use client";

import type { ReactNode } from "react";

import { motion, useReducedMotion } from "motion/react";

import { useMounted } from "@/hooks/use-mounted";

type FadeInProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
};

/**
 * On-load fade-in-up used by the hero. Stagger the slides with increasing
 * delays. When the visitor prefers reduced motion the final state is rendered
 * immediately.
 */
export function FadeIn({ children, className, delay = 0, distance = 18 }: FadeInProps) {
  const prefersReducedMotion = useReducedMotion();
  const mounted = useMounted();
  // `useReducedMotion` resolves on the client but is `null` on the server. Gate it
  // behind `mounted` so the first client render matches the server markup.
  const shouldReduceMotion = mounted && Boolean(prefersReducedMotion);

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y: distance }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.55,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
