import { YEAR_PROGRESS_DEFAULT_FOOTER_LINES } from "@/constants/templates/year-progress/layout";
import { GRID } from "@/constants/wallpaper/grid";
import { DEFAULT_WIDGET_PLACEMENT } from "@/constants/wallpaper/widgets";
import { autoColumns } from "@/lib/templates/day-cells";
import { dayOfYear, daysBetween, yearOfDateKey } from "@/lib/utils/date";
import { fitDotGrid, getLockScreenRegions, gridCellRect } from "@/lib/wallpaper/layout";
import type { ScreenClass } from "@/types/devices/iphone";
import type { GridLayout, Rect, WidgetPlacement } from "@/types/wallpaper/layout";

export function yearProgressGrid(
  device: ScreenClass,
  year: number,
  widgets: WidgetPlacement = DEFAULT_WIDGET_PLACEMENT,
): GridLayout {
  const count = daysBetween(`${year}-01-01`, `${year}-12-31`) + 1;

  return fitDotGrid({
    area: getLockScreenRegions(device, widgets).safeZone,
    screenWidth: device.pxWidth,
    scale: device.pxWidth / device.ptWidth,
    count,
    columns: autoColumns(count),
    widthRatio: GRID.defaultWidthRatio,
    dotRatio: GRID.defaultDotRatio,
    footerLines: YEAR_PROGRESS_DEFAULT_FOOTER_LINES,
  });
}

export function todayCellRect(
  device: ScreenClass,
  todayKey: string,
  widgets: WidgetPlacement = DEFAULT_WIDGET_PLACEMENT,
): Rect {
  return gridCellRect(yearProgressGrid(device, yearOfDateKey(todayKey), widgets), dayOfYear(todayKey) - 1);
}
