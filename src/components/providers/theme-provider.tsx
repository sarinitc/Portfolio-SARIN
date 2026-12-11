"use client";

import type { ComponentProps } from "react";

import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({ children, ...props }: ComponentProps<typeof NextThemesProvider>) {
  // The server bootstrap sets the theme before paint. On client mounts the
  // provider applies the theme itself, so its inline script can stay inert.
  const scriptType = typeof window === "undefined" ? props.scriptProps?.type : "text/plain";

  return (
    <NextThemesProvider {...props} scriptProps={{ ...props.scriptProps, type: scriptType }}>
      {children}
    </NextThemesProvider>
  );
}
