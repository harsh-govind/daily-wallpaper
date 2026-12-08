"use client";

import { useSyncExternalStore } from "react";

import { readThemePreference, resolveTheme, subscribeToTheme, writeThemePreference } from "@/lib/theme/store";
import type { ResolvedTheme } from "@/types/theme/theme";

const readResolvedTheme = (): ResolvedTheme => resolveTheme(readThemePreference());

const serverResolvedTheme = (): ResolvedTheme | null => null;

export function useTheme() {
  const theme = useSyncExternalStore(subscribeToTheme, readResolvedTheme, serverResolvedTheme);

  function toggle() {
    const next: ResolvedTheme = theme === "dark" ? "light" : "dark";
    writeThemePreference(next === resolveTheme("system") ? "system" : next);
  }

  return { theme, toggle };
}
