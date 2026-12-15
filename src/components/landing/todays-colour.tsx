import { TODAYS_COLOUR_COPY } from "@/constants/landing/sections";
import { signalCss } from "@/lib/landing/color";
import { cn } from "@/lib/utils";
import type { TodaysColourProps } from "@/types/landing/sections";

export function TodaysColour({ hue, className }: TodaysColourProps) {
  return (
    <p className={cn("font-mono text-[13px] leading-[1.5] text-lp-ink-2 tabular-nums", className)}>
      {TODAYS_COLOUR_COPY.label}
      <span className="dark:hidden">{signalCss(hue, "light")}</span>
      <span className="hidden dark:inline">{signalCss(hue, "dark")}</span>
    </p>
  );
}
