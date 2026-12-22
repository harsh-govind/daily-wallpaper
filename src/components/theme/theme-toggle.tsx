"use client";

import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { THEME_TOGGLE_COPY } from "@/constants/app/shell";
import { useTheme } from "@/hooks/theme/use-theme";
import { cn } from "@/lib/utils";
import type { ThemeToggleProps } from "@/types/components/common";

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  const label = isDark ? THEME_TOGGLE_COPY.toLight : THEME_TOGGLE_COPY.toDark;

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cn(theme === null && "invisible", className)}
    >
      {isDark ? <Sun /> : <Moon />}
    </Button>
  );
}
