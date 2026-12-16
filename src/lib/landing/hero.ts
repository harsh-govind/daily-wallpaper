import { DEVICE_FRAME, HERO_DATE_FORMAT, HERO_DATE_LOCALE, SCREEN_CORNER_RADIUS_PT } from "@/constants/landing/hero";
import { isDateKey, parseDateKey } from "@/lib/utils/date";
import type { ScreenClass } from "@/types/devices/iphone";
import type { DeviceFrameStyle } from "@/types/landing/hero";

export function formatFactDate(dateKey: string) {
  return isDateKey(dateKey)
    ? parseDateKey(dateKey).toLocaleDateString(HERO_DATE_LOCALE, HERO_DATE_FORMAT)
    : dateKey;
}

export function screenRadiusPt(screen: ScreenClass) {
  return SCREEN_CORNER_RADIUS_PT[`${screen.ptWidth}x${screen.ptHeight}`] ?? DEVICE_FRAME.defaultScreenRadiusPt;
}

function containerPercent(value: number, total: number) {
  return `${Number(((value / total) * 100).toFixed(4))}cqw`;
}

export function deviceFrameStyle(screen: ScreenClass): DeviceFrameStyle {
  const { bezelPt, edgePx } = DEVICE_FRAME;
  const radius = screenRadiusPt(screen);
  const total = screen.ptWidth + bezelPt * 2 + edgePx * 2;

  return {
    maxWidth: `${total}px`,
    frame: {
      padding: containerPercent(bezelPt, total),
      borderRadius: containerPercent(radius + bezelPt + edgePx, total),
    },
    screen: {
      aspectRatio: `${screen.pxWidth} / ${screen.pxHeight}`,
      borderRadius: containerPercent(radius, total),
    },
  };
}
