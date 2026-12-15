import { MORNING_BANNER, MORNING_CHROME_PT } from "@/constants/landing/morning";
import { DEFAULT_WIDGET_PLACEMENT } from "@/constants/wallpaper/widgets";
import { getLockScreenRegions, placeRectInPercent, pointsToContainerWidth } from "@/lib/wallpaper/layout";
import type { ShortcutsBannerProps } from "@/types/landing/morning";

export function ShortcutsBanner({ device, shown }: ShortcutsBannerProps) {
  const regions = getLockScreenRegions(device, DEFAULT_WIDGET_PLACEMENT);
  const anchor = regions.widgets ?? regions.clock;
  const pt = (points: number) => pointsToContainerWidth(points, device);

  return (
    <div
      aria-hidden
      data-shown={shown}
      className="pointer-events-none absolute flex -translate-y-3 items-center bg-neutral-900 text-white opacity-0 transition-[opacity,translate] duration-240 ease-lp-drawer [font-family:system-ui] data-[shown=true]:translate-y-0 data-[shown=true]:opacity-100 group-data-[push=end]/morning:duration-0"
      style={{
        top: placeRectInPercent(anchor, device).top,
        left: pt(MORNING_CHROME_PT.bannerInset),
        right: pt(MORNING_CHROME_PT.bannerInset),
        borderRadius: pt(MORNING_CHROME_PT.bannerRadius),
        padding: pt(MORNING_CHROME_PT.bannerPadding),
        gap: pt(MORNING_CHROME_PT.bannerGap),
      }}
    >
      <span
        className="flex shrink-0 items-center justify-center bg-neutral-700"
        style={{
          width: pt(MORNING_CHROME_PT.bannerIcon),
          height: pt(MORNING_CHROME_PT.bannerIcon),
          borderRadius: pt(MORNING_CHROME_PT.bannerIconRadius),
        }}
      >
        <svg viewBox="0 0 24 24" className="size-[62%]" fill="none">
          <path d="M12 3.5 20 9l-8 5.5L4 9Z" className="fill-white" />
          <path d="m5.6 13.2 6.4 4.4 6.4-4.4L20 14.3l-8 5.5-8-5.5Z" className="fill-white/55" />
        </svg>
      </span>
      <span className="flex min-w-0 flex-1 flex-col leading-tight" style={{ fontSize: pt(MORNING_CHROME_PT.bannerTitle) }}>
        <span className="flex items-baseline justify-between">
          <span className="font-semibold">{MORNING_BANNER.app}</span>
          <span className="text-white/50" style={{ fontSize: pt(MORNING_CHROME_PT.bannerMeta) }}>
            {MORNING_BANNER.when}
          </span>
        </span>
        <span className="truncate text-white/85">{MORNING_BANNER.body}</span>
      </span>
    </div>
  );
}
