import { MORNING_CHROME_PT } from "@/constants/landing/morning";
import { pointsToContainerWidth } from "@/lib/wallpaper/layout";
import type { PushRingProps, StaticRingProps } from "@/types/landing/morning";

export function PushRing({ ring, dayNumber, device }: PushRingProps) {
  const pt = (points: number) => pointsToContainerWidth(points, device);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <svg
        viewBox="0 0 100 100"
        className="absolute aspect-square -translate-x-1/2 -translate-y-1/2 overflow-visible"
        style={{ left: ring.left, top: ring.top, width: ring.zoomSize }}
      >
        <g className="origin-center transition-transform duration-0 group-data-[push=end]/morning:scale-[calc(1/1.8)] group-data-[push=play]/morning:scale-[calc(1/1.8)] group-data-[push=play]/morning:delay-2200 group-data-[push=play]/morning:duration-700 group-data-[push=play]/morning:ease-lp-in-out">
          <circle
            cx="50"
            cy="50"
            r="50"
            fill="none"
            strokeWidth={1}
            pathLength={1}
            transform="rotate(-90 50 50)"
            vectorEffect="non-scaling-stroke"
            className="stroke-lp-signal transition-[stroke-dashoffset] duration-0 [stroke-dasharray:1] [stroke-dashoffset:1] group-data-[push=end]/morning:[stroke-dashoffset:0] group-data-[push=play]/morning:delay-900 group-data-[push=play]/morning:duration-400 group-data-[push=play]/morning:ease-lp-out group-data-[push=play]/morning:[stroke-dashoffset:0]"
          />
        </g>
      </svg>
      <div
        className="absolute -translate-y-1/2 opacity-0 transition-opacity duration-0 group-data-[push=play]/morning:opacity-100 group-data-[push=play]/morning:delay-1100 group-data-[push=play]/morning:duration-200"
        style={{ left: ring.labelLeft, top: ring.top }}
      >
        <span
          className="block font-dot-round leading-none font-semibold text-white tabular-nums transition-opacity duration-0 group-data-[push=end]/morning:opacity-0 group-data-[push=play]/morning:opacity-0 group-data-[push=play]/morning:delay-2200 group-data-[push=play]/morning:duration-300"
          style={{ fontSize: pt(MORNING_CHROME_PT.labelFont) }}
        >
          {dayNumber}
        </span>
      </div>
    </div>
  );
}

export function StaticRing({ ring }: StaticRingProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      className="pointer-events-none absolute aspect-square -translate-x-1/2 -translate-y-1/2 overflow-visible"
      style={{ left: ring.left, top: ring.top, width: ring.endSize }}
    >
      <circle cx="50" cy="50" r="50" fill="none" strokeWidth={1} vectorEffect="non-scaling-stroke" className="stroke-lp-signal" />
    </svg>
  );
}
