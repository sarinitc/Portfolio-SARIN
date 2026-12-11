"use client";

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";

export function HeroTextReplay({ children }: { children: ReactNode }) {
  const marker = useRef<HTMLDivElement>(null);
  const [visit, setVisit] = useState(0);

  useEffect(() => {
    const hero = marker.current?.closest("section");
    if (!hero) return;

    let wasOutside = false;
    const replay = () => setVisit((previous) => previous + 1);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && wasOutside) replay();
        wasOutside = !entry.isIntersecting;
      }
    });
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) replay();
    };
    observer.observe(hero);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      observer.disconnect();
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  return (
    <div ref={marker} className="contents">
      <Fragment key={visit}>{children}</Fragment>
    </div>
  );
}
