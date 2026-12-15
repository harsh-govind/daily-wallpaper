import { YearRibbonReadout } from "@/components/landing/year-ribbon-readout";
import { DAYS_PER_WEEK, DOT_GRID, RIBBON } from "@/constants/landing/sign";
import { ribbonDots, ribbonLabel, ribbonLayout } from "@/lib/landing/sign";
import { cn } from "@/lib/utils";
import type { YearRibbonProps } from "@/types/landing/sign";

export function YearRibbon({ todayKey, className }: YearRibbonProps) {
  const layout = ribbonLayout(todayKey);
  const dots = ribbonDots(layout);
  const today = dots[layout.todayIndex];

  return (
    <div className={cn("w-full", className)}>
      <YearRibbonReadout layout={layout}>
        <svg
          viewBox={`0 0 ${layout.columns * DOT_GRID.pitch} ${DAYS_PER_WEEK * DOT_GRID.pitch}`}
          role="img"
          aria-label={ribbonLabel(layout)}
          className="block h-auto w-full"
        >
          <g className="fill-lp-dot-past">
            {dots.slice(0, layout.todayIndex).map((dot) => (
              <circle key={dot.index} cx={dot.cx} cy={dot.cy} r={DOT_GRID.radius} />
            ))}
          </g>
          <g className="fill-lp-dot-off">
            {dots.slice(layout.todayIndex + 1).map((dot) => (
              <circle key={dot.index} cx={dot.cx} cy={dot.cy} r={DOT_GRID.radius} />
            ))}
          </g>
          {today ? (
            <circle
              cx={today.cx}
              cy={today.cy}
              r={DOT_GRID.radius}
              style={{ transitionDelay: `${RIBBON.settleDelayMs}ms` }}
              className="origin-center scale-100 fill-lp-signal [transform-box:fill-box] motion-safe:transition-[scale] motion-safe:duration-600 motion-safe:ease-lp-out motion-safe:starting:scale-60"
            />
          ) : null}
        </svg>
      </YearRibbonReadout>
    </div>
  );
}
