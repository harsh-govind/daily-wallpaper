import { FOOTER_PT, GRID } from "@/constants/wallpaper/grid";
import { LOCK_SCREEN_PT } from "@/constants/wallpaper/lock-screen";
import { DEFAULT_WIDGET_PLACEMENT } from "@/constants/wallpaper/widgets";
import type { ScreenClass } from "@/types/devices/iphone";
import type {
  GridLayout,
  LockScreenRegions,
  Rect,
  WidgetPlacement,
} from "@/types/wallpaper/layout";

export function getLockScreenRegions(
  screen: ScreenClass,
  widgetPlacement: WidgetPlacement = DEFAULT_WIDGET_PLACEMENT,
): LockScreenRegions {
  const scale = screen.pxWidth / screen.ptWidth;
  const px = (pt: number) => Math.round(pt * scale);
  const top = screen.safeTop;
  const bottom = screen.ptHeight - screen.safeBottom;
  const maxContentWidth = screen.ptWidth - LOCK_SCREEN_PT.sideMargin * 2;
  const centered = (widthPt: number, topPt: number, heightPt: number): Rect => ({
    x: px((screen.ptWidth - widthPt) / 2),
    y: px(topPt),
    width: px(widthPt),
    height: px(heightPt),
  });
  const square = (centerXPt: number, topPt: number, sizePt: number): Rect => ({
    x: px(centerXPt - sizePt / 2),
    y: px(topPt),
    width: px(sizePt),
    height: px(sizePt),
  });
  const controlsTop = bottom - LOCK_SCREEN_PT.controlsBottom - LOCK_SCREEN_PT.controlsSize;
  const widgetWidth = Math.min(LOCK_SCREEN_PT.widgetsMaxWidth, maxContentWidth);
  const bottomWidgetsTop =
    controlsTop - LOCK_SCREEN_PT.bottomWidgetsGap - LOCK_SCREEN_PT.bottomWidgetsHeight;
  const safeTopPt =
    top +
    (widgetPlacement === "top" ? LOCK_SCREEN_PT.widgetsBottom : LOCK_SCREEN_PT.clockBottom) +
    LOCK_SCREEN_PT.clearanceTop;
  const safeBottomPt =
    (widgetPlacement === "bottom" ? bottomWidgetsTop : controlsTop) -
    LOCK_SCREEN_PT.clearanceBottom;
  const widgetRects: Record<WidgetPlacement, Rect | null> = {
    top: centered(
      widgetWidth,
      top + LOCK_SCREEN_PT.widgetsTop,
      LOCK_SCREEN_PT.widgetsBottom - LOCK_SCREEN_PT.widgetsTop,
    ),
    bottom: centered(widgetWidth, bottomWidgetsTop, LOCK_SCREEN_PT.bottomWidgetsHeight),
    none: null,
  };

  return {
    scale,
    date: centered(
      LOCK_SCREEN_PT.dateWidth,
      top + LOCK_SCREEN_PT.dateTop,
      LOCK_SCREEN_PT.dateHeight,
    ),
    clock: centered(
      Math.min(LOCK_SCREEN_PT.clockMaxWidth, maxContentWidth),
      top + LOCK_SCREEN_PT.clockTop,
      LOCK_SCREEN_PT.clockBottom - LOCK_SCREEN_PT.clockTop,
    ),
    widgets: widgetRects[widgetPlacement],
    flashlight: square(LOCK_SCREEN_PT.controlsInset, controlsTop, LOCK_SCREEN_PT.controlsSize),
    camera: square(
      screen.ptWidth - LOCK_SCREEN_PT.controlsInset,
      controlsTop,
      LOCK_SCREEN_PT.controlsSize,
    ),
    safeZone: {
      x: 0,
      y: px(safeTopPt),
      width: screen.pxWidth,
      height: px(safeBottomPt) - px(safeTopPt),
    },
  };
}

export function createGridLayout(
  screen: ScreenClass,
  dotCount: number,
  widgetPlacement: WidgetPlacement = DEFAULT_WIDGET_PLACEMENT,
): GridLayout {
  const { scale, safeZone } = getLockScreenRegions(screen, widgetPlacement);
  const px = (pt: number) => Math.round(pt * scale);
  const columns = GRID.columns;
  const rows = Math.max(1, Math.ceil(dotCount / columns));
  const footerGap = px(FOOTER_PT.gapAboveFooter);
  const primarySize = px(FOOTER_PT.primarySize);
  const lineGap = px(FOOTER_PT.lineGap);
  const secondarySize = px(FOOTER_PT.secondarySize);
  const footerHeight = primarySize + lineGap + secondarySize;
  const maxWidth = Math.floor(screen.pxWidth * GRID.maxWidthRatio);
  const maxHeight = safeZone.height - footerGap - footerHeight;
  const span = (count: number) => count - (1 - GRID.dotRatio);
  let pitch = Math.floor(Math.min(maxWidth / span(columns), maxHeight / span(rows)));
  let dot = 0;
  let gap = 0;

  for (; pitch > GRID.minPitch; pitch -= 1) {
    dot = Math.round(pitch * GRID.dotRatio);
    gap = pitch - dot;

    if (columns * pitch - gap <= maxWidth && rows * pitch - gap <= maxHeight) {
      break;
    }
  }

  const width = columns * pitch - gap;
  const height = rows * pitch - gap;
  const groupHeight = height + footerGap + footerHeight;
  const x = Math.floor((screen.pxWidth - width) / 2);
  const y = safeZone.y + Math.floor((safeZone.height - groupHeight) / 2);

  return {
    columns,
    rows,
    dot,
    gap,
    pitch,
    x,
    y,
    width,
    height,
    footer: {
      y: y + height + footerGap,
      primarySize,
      lineGap,
      secondarySize,
      height: footerHeight,
    },
  };
}

export function placeRectInPercent(rect: Rect, screen: ScreenClass) {
  return {
    left: `${(rect.x / screen.pxWidth) * 100}%`,
    top: `${(rect.y / screen.pxHeight) * 100}%`,
    width: `${(rect.width / screen.pxWidth) * 100}%`,
    height: `${(rect.height / screen.pxHeight) * 100}%`,
  };
}

export function pointsToContainerWidth(points: number, screen: ScreenClass) {
  return `${(points / screen.ptWidth) * 100}cqw`;
}
