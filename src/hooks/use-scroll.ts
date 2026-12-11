"use client";

import { useSyncExternalStore } from "react";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true });

  return () => {
    window.removeEventListener("scroll", onStoreChange);
  };
}

function getServerSnapshot() {
  return false;
}

export function useScroll(threshold = 8) {
  const isScrolled = useSyncExternalStore(
    subscribe,
    () => window.scrollY > threshold,
    getServerSnapshot,
  );

  return { isScrolled };
}
