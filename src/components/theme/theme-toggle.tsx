"use client";

import { Moon, Sun } from "lucide-react";

import { useTheme } from "@/hooks/theme/use-theme";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cn(
        "fixed right-4 bottom-4 z-50 grid size-10 place-items-center overflow-hidden rounded-full border bg-background/80 text-foreground shadow-lg backdrop-blur-md transition-[scale,background-color] duration-200 outline-none hover:scale-105 hover:bg-muted active:scale-95 focus-visible:ring-3 focus-visible:ring-ring/50",
        theme === null && "invisible",
      )}
    >
      <Sun
        className={cn(
          "col-start-1 row-start-1 size-[18px] transition-all duration-500 ease-out",
          isDark ? "translate-y-0 rotate-0 opacity-100" : "translate-y-6 rotate-90 opacity-0",
        )}
      />
      <Moon
        className={cn(
          "col-start-1 row-start-1 size-[18px] transition-all duration-500 ease-out",
          isDark ? "-translate-y-6 -rotate-90 opacity-0" : "translate-y-0 rotate-0 opacity-100",
        )}
      />
    </button>
  );
}
