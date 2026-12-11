"use client";

import { useEffect, useState } from "react";

import { useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

type TypingAnimationProps = {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  className?: string;
};

export function TypingAnimation({
  words,
  typingSpeed = 65,
  deletingSpeed = 30,
  pauseDuration = 3200,
  className,
}: TypingAnimationProps) {
  const prefersReducedMotion = useReducedMotion();
  // The initial text must be identical on the server and during hydration, so it
  // never depends on a client-only media query. Reduced-motion users are served
  // the full phrase by the always-rendered static node below (toggled with CSS),
  // so nothing here needs to branch on the media query during render.
  const [text, setText] = useState(words.length === 1 ? "" : (words[0] ?? ""));

  useEffect(() => {
    if (words.length === 0 || prefersReducedMotion) {
      return;
    }

    const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    const phrases = words.map((word) =>
      Array.from(segmenter.segment(word), ({ segment }) => segment),
    );
    let wordIndex = 0;
    let charIndex = words.length === 1 ? 0 : (phrases[0]?.length ?? 0);
    let isDeleting = false;
    let timeout: ReturnType<typeof setTimeout> | undefined;

    const schedule = (delay: number) => {
      timeout = setTimeout(tick, delay);
    };

    const tick = () => {
      const currentWord = phrases[wordIndex] ?? [];

      if (!isDeleting) {
        if (charIndex < currentWord.length) {
          charIndex += 1;
          setText(currentWord.slice(0, charIndex).join(""));
          schedule(typingSpeed);
        } else {
          isDeleting = true;
          schedule(pauseDuration);
        }

        return;
      }

      if (charIndex > 0) {
        charIndex -= 1;
        setText(currentWord.slice(0, charIndex).join(""));
        schedule(deletingSpeed);
      } else {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        schedule(350);
      }
    };

    schedule(words.length === 1 ? typingSpeed : pauseDuration);

    return () => {
      if (timeout) {
        clearTimeout(timeout);
      }
    };
  }, [deletingSpeed, pauseDuration, prefersReducedMotion, typingSpeed, words]);

  if (words.length === 0) {
    return null;
  }

  const longestWord = words.reduce((longest, word) =>
    word.length > longest.length ? word : longest,
  );

  return (
    <span className={cn("relative inline-grid max-w-full align-top text-start", className)}>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true" className="invisible col-start-1 row-start-1 pe-1">
        {longestWord}
      </span>
      <span aria-hidden="true" className="col-start-1 row-start-1 pe-1 motion-reduce:hidden">
        {text}
        <span className="animate-caret ms-0.5 inline-block h-[0.95em] w-px bg-current align-[-0.08em]" />
      </span>
      <span aria-hidden="true" className="hidden col-start-1 row-start-1 pe-1 motion-reduce:inline">
        {words.join(", ")}
      </span>
    </span>
  );
}
