import { PREVIEW_CHROME_PT } from "@/constants/wallpaper/lock-screen";
import { cn } from "@/lib/utils";
import { pointsToContainerWidth } from "@/lib/wallpaper/layout";
import type { MorningPhoneProps } from "@/types/landing/morning";

export function MorningPhone({ device, label, size, children }: MorningPhoneProps) {
  const pt = (points: number) => pointsToContainerWidth(points, device);

  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "shrink-0 rounded-[calc(var(--screen)*0.167)] border border-lp-frame-edge bg-lp-frame p-[calc(var(--screen)*0.03)] shadow-[0_1px_2px_rgb(0_0_0/0.3)] supports-[corner-shape:squircle]:[corner-shape:squircle]",
        size === "stage"
          ? "[--screen:min(402px,calc((100svh-96px)*0.447))] max-lg:[--screen:min(402px,72vw,calc((100svh-216px)*0.447))]"
          : "[--screen:min(240px,28vw)] max-sm:[--screen:36vw]",
      )}
    >
      <div
        className="@container relative w-(--screen) overflow-hidden rounded-[calc(var(--screen)*0.137)] bg-black [--lp-signal:var(--lp-pick,oklch(0.72_0.17_var(--hue,145)))] [transition-property:--lp-signal] duration-200 ease-lp-out supports-[corner-shape:squircle]:[corner-shape:squircle]"
        style={{ aspectRatio: `${device.ptWidth} / ${device.ptHeight}` }}
      >
        {children}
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
    </div>
  );
}
