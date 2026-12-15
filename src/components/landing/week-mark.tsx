import { DAYS_PER_WEEK, DOT_GRID } from "@/constants/landing/sign";
import { weekMarkLabel, weekMarkStates } from "@/lib/landing/sign";
import { cn } from "@/lib/utils";
import type { WeekMarkProps } from "@/types/landing/sign";

export function WeekMark({ todayKey, className }: WeekMarkProps) {
  const states = weekMarkStates(todayKey);

  return (
    <svg
      viewBox={`0 0 ${DAYS_PER_WEEK * DOT_GRID.pitch} ${DOT_GRID.pitch}`}
      role="img"
      aria-label={weekMarkLabel(todayKey)}
      className={cn("block h-2 w-auto shrink-0", className)}
    >
      {states.map((state, index) => (
        <circle
          key={index}
          cx={index * DOT_GRID.pitch + DOT_GRID.pitch / 2}
          cy={DOT_GRID.pitch / 2}
          r={DOT_GRID.radius}
          className={cn(
            state === "past" && "fill-lp-dot-past",
            state === "today" && "fill-lp-signal",
            state === "future" && "fill-lp-dot-off",
          )}
        />
      ))}
    </svg>
  );
}
