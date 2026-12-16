"use client";

import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { THEME_TOGGLE_COPY } from "@/constants/app/shell";
import { useTheme } from "@/hooks/theme/use-theme";
import { cn } from "@/lib/utils";
import type { ThemeToggleProps } from "@/types/components/common";

export function ThemeToggle({ floating = false }: ThemeToggleProps) {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  const label = isDark ? THEME_TOGGLE_COPY.toLight : THEME_TOGGLE_COPY.toDark;

  return (
    <Button
      variant="outline"
      size={floating ? "icon-lg" : "icon-sm"}
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cn(
        "grid place-items-center overflow-hidden",
        floating &&
          "fixed right-4 bottom-4 z-50 bg-background [html:has([data-landing])_&]:hidden [html:has([data-site-header])_&]:hidden",
        theme === null && "invisible",
      )}
    >
      <Sun
        className={cn(
          "col-start-1 row-start-1 transition-all duration-300 ease-out",
          isDark ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        )}
      />
      <Moon
        className={cn(
          "col-start-1 row-start-1 transition-all duration-300 ease-out",
          isDark ? "-translate-y-6 opacity-0" : "translate-y-0 opacity-100",
        )}
      />
    </Button>
  );
}
