import { MORNING_CLOCK_FONT_PT } from "@/constants/landing/morning";
import { PREVIEW_CHROME_PT } from "@/constants/wallpaper/lock-screen";
import { DEFAULT_WIDGET_PLACEMENT } from "@/constants/wallpaper/widgets";
import { getLockScreenRegions, placeRectInPercent, pointsToContainerWidth } from "@/lib/wallpaper/layout";
import type { MorningScreenChromeProps } from "@/types/landing/morning";

export function MorningScreenChrome({ device, dateLabel, clock }: MorningScreenChromeProps) {
  const regions = getLockScreenRegions(device, DEFAULT_WIDGET_PLACEMENT);
  const pt = (points: number) => pointsToContainerWidth(points, device);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 text-white/85 [font-family:system-ui]">
      <div
        className="absolute flex items-center justify-center font-semibold whitespace-nowrap tabular-nums [text-box:trim-both_cap_alphabetic]"
        style={{ ...placeRectInPercent(regions.date, device), fontSize: pt(PREVIEW_CHROME_PT.dateFontSize) }}
      >
        {dateLabel}
      </div>
      <div
        className="absolute flex items-center justify-center font-dot-round leading-none font-semibold whitespace-nowrap text-white"
        style={{ ...placeRectInPercent(regions.clock, device), fontSize: pt(MORNING_CLOCK_FONT_PT) }}
      >
        {clock}
      </div>
      {[regions.flashlight, regions.camera].map((rect) => (
        <div key={rect.x} className="absolute rounded-full bg-white/12" style={placeRectInPercent(rect, device)} />
      ))}
    </div>
  );
}
