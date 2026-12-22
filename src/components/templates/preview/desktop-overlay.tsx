import { DESKTOP_MENU_ITEMS, DESKTOP_PREVIEW_CHROME_PT } from "@/constants/wallpaper/desktop";
import { useClock } from "@/hooks/wallpaper/use-clock";
import { pointsToContainerWidth } from "@/lib/wallpaper/layout";
import type { DesktopOverlayProps } from "@/types/components/templates";

const GLASS = "bg-white/15 backdrop-blur";

export function DesktopOverlay({ device }: DesktopOverlayProps) {
  const clock = useClock();
  const pt = (points: number) => pointsToContainerWidth(points, device);
  const chrome = DESKTOP_PREVIEW_CHROME_PT;

  return (
    <div className="pointer-events-none absolute inset-0 text-white/85 [font-family:system-ui]">
      <div
        className={`absolute inset-x-0 top-0 flex items-center justify-between ${GLASS}`}
        style={{ height: pt(device.safeTop), paddingInline: pt(chrome.menuInset), fontSize: pt(chrome.menuFontSize) }}
      >
        <div className="flex items-center" style={{ gap: pt(chrome.menuGap) }}>
          {DESKTOP_MENU_ITEMS.map((item, index) => (
            <span key={item} className={index === 0 ? "font-bold" : undefined}>
              {item}
            </span>
          ))}
        </div>
        <span className="whitespace-nowrap">
          {clock.date} {clock.time}
        </span>
      </div>
      <div
        className={`absolute left-1/2 flex -translate-x-1/2 items-center ${GLASS}`}
        style={{
          bottom: pt(chrome.dockBottom),
          height: pt(chrome.dockHeight),
          padding: pt(chrome.dockPadding),
          gap: pt(chrome.dockPadding),
          borderRadius: pt(chrome.dockHeight / 3),
        }}
      >
        {Array.from({ length: chrome.dockIcons }, (_, index) => (
          <div
            key={index}
            className="bg-white/25"
            style={{ width: pt(chrome.dockIcon), height: pt(chrome.dockIcon), borderRadius: pt(chrome.dockIcon / 4.5) }}
          />
        ))}
      </div>
    </div>
  );
}
