import { useMemo } from "react";

import { PREVIEW_CHROME_PT } from "@/constants/wallpaper/lock-screen";
import { useClock } from "@/hooks/wallpaper/use-clock";
import {
  getLockScreenRegions,
  placeRectInPercent,
  pointsToContainerWidth,
} from "@/lib/wallpaper/layout";
import type { LockScreenOverlayProps } from "@/types/components/templates";

const GLASS = "bg-white/15 backdrop-blur";

export function LockScreenOverlay({ device, widgets }: LockScreenOverlayProps) {
  const regions = useMemo(() => getLockScreenRegions(device, widgets), [device, widgets]);
  const clock = useClock();
  const place = (rect: Parameters<typeof placeRectInPercent>[0]) =>
    placeRectInPercent(rect, device);
  const pt = (points: number) => pointsToContainerWidth(points, device);

  return (
    <div className="pointer-events-none absolute inset-0 text-white/85 [font-family:system-ui]">
      {device.cutout === "dynamicIsland" ? (
        <div
          className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black ring-1 ring-white/10"
          style={{
            top: pt(PREVIEW_CHROME_PT.islandTop),
            width: pt(PREVIEW_CHROME_PT.islandWidth),
            height: pt(PREVIEW_CHROME_PT.islandHeight),
          }}
        />
      ) : null}
      <div
        className="absolute flex items-center justify-center font-semibold whitespace-nowrap text-white mix-blend-difference"
        style={{ ...place(regions.date), fontSize: pt(PREVIEW_CHROME_PT.dateFontSize) }}
      >
        {clock.date}
      </div>
      <div
        className="absolute flex items-center justify-center font-bold leading-none tracking-tight text-white mix-blend-difference"
        style={{ ...place(regions.clock), fontSize: pt(PREVIEW_CHROME_PT.clockFontSize) }}
      >
        {clock.time}
      </div>
      {regions.widgets ? (
        <div className="absolute flex gap-[4%]" style={place(regions.widgets)}>
          <div className={`h-full flex-[2] rounded-[18%/40%] ${GLASS}`} />
          <div className={`aspect-square h-full rounded-full ${GLASS}`} />
          <div className={`aspect-square h-full rounded-full ${GLASS}`} />
        </div>
      ) : null}
      {[regions.flashlight, regions.camera].map((rect) => (
        <div
          key={rect.x}
          className={`absolute rounded-full ${GLASS}`}
          style={place(rect)}
        />
      ))}
      {device.safeBottom ? (
        <div
          className="absolute left-1/2 -translate-x-1/2 rounded-full bg-white/80"
          style={{
            bottom: pt(PREVIEW_CHROME_PT.homeIndicatorBottom),
            width: pt(PREVIEW_CHROME_PT.homeIndicatorWidth),
            height: pt(PREVIEW_CHROME_PT.homeIndicatorHeight),
          }}
        />
      ) : null}
    </div>
  );
}
