import { DESKTOP_LAYOUT, DEFAULT_DESKTOP_POSITION } from "@/constants/wallpaper/desktop";
import { FOOTER_PT, GRID } from "@/constants/wallpaper/grid";
import { LOCK_SCREEN_PT } from "@/constants/wallpaper/lock-screen";
import { DEFAULT_WIDGET_PLACEMENT } from "@/constants/wallpaper/widgets";
import { landscapeMonthsPerRow } from "@/lib/wallpaper/landscape";
import type { ScreenClass } from "@/types/devices/iphone";
import type {
  BlockLayout,
  DesktopPosition,
  DesktopRegions,
  FooterLayout,
  GridFitInput,
  GridLayout,
  LockScreenRegions,
  MonthsFitInput,
  MonthsLayout,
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
    kind: "iphone",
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

export function getDesktopRegions(
  screen: ScreenClass,
  position: DesktopPosition = DEFAULT_DESKTOP_POSITION,
  sizePercent: number = DESKTOP_LAYOUT.defaultSize,
): DesktopRegions {
  const pxPerPt = screen.pxWidth / screen.ptWidth;
  const px = (pt: number) => Math.round(pt * pxPerPt);
  const size = Math.min(DESKTOP_LAYOUT.maxSize, Math.max(DESKTOP_LAYOUT.minSize, sizePercent)) / 100;
  const usableTop = screen.safeTop + DESKTOP_LAYOUT.verticalPaddingPt;
  const usableHeight = screen.ptHeight - screen.safeBottom - DESKTOP_LAYOUT.verticalPaddingPt - usableTop;
  const maxWidth = screen.ptWidth - DESKTOP_LAYOUT.edgeMarginPt * 2;
  const height = usableHeight * size;
  const width = Math.min(maxWidth, height * DESKTOP_LAYOUT.aspect[position]);
  const left = {
    left: DESKTOP_LAYOUT.edgeMarginPt,
    center: (screen.ptWidth - width) / 2,
    right: screen.ptWidth - DESKTOP_LAYOUT.edgeMarginPt - width,
  }[position];
  const safeZone: Rect = {
    x: px(left),
    y: px(usableTop + (usableHeight - height) / 2),
    width: px(width),
    height: px(height),
  };

  return {
    kind: "desktop",
    scale: safeZone.height / DESKTOP_LAYOUT.virtualHeightPt,
    menuBar: { x: 0, y: 0, width: screen.pxWidth, height: px(screen.safeTop) },
    dock: {
      x: 0,
      y: screen.pxHeight - px(screen.safeBottom),
      width: screen.pxWidth,
      height: px(screen.safeBottom),
    },
    safeZone,
  };
}

export function computeFooter(scale: number, lines: number, top: number): FooterLayout {
  const px = (pt: number) => Math.round(pt * scale);
  const primarySize = px(FOOTER_PT.primarySize);
  const secondarySize = px(FOOTER_PT.secondarySize);
  const lineGap = px(FOOTER_PT.lineGap);
  const textHeight =
    lines <= 0 ? 0 : lines === 1 ? primarySize : primarySize + lineGap + secondarySize;
  const gap = lines > 0 ? px(FOOTER_PT.gapAboveFooter) : 0;

  return { y: top + gap, primarySize, secondarySize, lineGap, height: gap + textHeight };
}

export function fitDotGrid({
  area,
  screenWidth,
  scale,
  count,
  columns,
  widthRatio,
  dotRatio,
  footerLines,
  rows: fixedRows,
  maxPitch = Infinity,
}: GridFitInput): GridLayout {
  const rows = fixedRows ?? Math.max(1, Math.ceil(count / columns));
  const footerHeight = computeFooter(scale, footerLines, 0).height;
  const maxWidth = Math.min(area.width, Math.floor(screenWidth * widthRatio));
  const maxHeight = area.height - footerHeight;
  const span = (cells: number) => cells - (1 - dotRatio);
  let pitch = Math.floor(Math.min(maxWidth / span(columns), maxHeight / span(rows), maxPitch));
  let dot = pitch;
  let gap = 0;

  for (; pitch > GRID.minPitch; pitch -= 1) {
    dot = Math.max(1, Math.round(pitch * dotRatio));
    gap = pitch - dot;

    if (columns * pitch - gap <= maxWidth && rows * pitch - gap <= maxHeight) {
      break;
    }
  }

  const width = columns * pitch - gap;
  const height = rows * pitch - gap;
  const x = area.x + Math.floor((area.width - width) / 2);
  const y = area.y + Math.floor((area.height - height - footerHeight) / 2);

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
    footer: computeFooter(scale, footerLines, y + height),
  };
}

export function gridCellRect(grid: GridLayout, index: number): Rect {
  return {
    x: grid.x + (index % grid.columns) * grid.pitch,
    y: grid.y + Math.floor(index / grid.columns) * grid.pitch,
    width: grid.dot,
    height: grid.dot,
  };
}

export function fitMonthsGrid({
  area,
  screenWidth,
  scale,
  count,
  widthRatio,
  dotRatio,
  footerLines,
  landscape = false,
}: MonthsFitInput): MonthsLayout {
  const footerHeight = computeFooter(scale, footerLines, 0).height;
  const maxWidth = Math.min(area.width, Math.floor(screenWidth * Math.max(widthRatio, 0.7)));
  const maxHeight = area.height - footerHeight;
  const blocksPerRow = landscape
    ? landscapeMonthsPerRow({
        count,
        width: maxWidth,
        height: maxHeight,
        blockWidth: 7,
        blockHeight: GRID.monthWeeks + GRID.monthTitleRatio + GRID.monthTitleGapRatio,
        gapX: GRID.monthBlockGapX,
        gapY: GRID.monthBlockGapY,
      })
    : count <= 1 ? 1 : count <= 4 ? 2 : 3;
  const blockRows = Math.ceil(count / blocksPerRow);
  const measure = (pitch: number) => {
    const dot = Math.max(1, Math.round(pitch * dotRatio));
    const gap = pitch - dot;
    const titleSize = Math.min(Math.round(pitch * GRID.monthTitleRatio), Math.round(GRID.monthTitleMaxPt * scale));
    const titleGap = Math.round(pitch * GRID.monthTitleGapRatio);
    const blockWidth = 7 * pitch - gap;
    const blockHeight = titleSize + titleGap + GRID.monthWeeks * pitch - gap;
    const blockGapX = Math.round(pitch * GRID.monthBlockGapX);
    const blockGapY = Math.round(pitch * GRID.monthBlockGapY);
    const width = blocksPerRow * blockWidth + (blocksPerRow - 1) * blockGapX;
    const height = blockRows * blockHeight + (blockRows - 1) * blockGapY;

    return { dot, gap, titleSize, titleGap, blockWidth, blockHeight, blockGapX, blockGapY, width, height };
  };
  let pitch = Math.floor(maxWidth / (blocksPerRow * 7));
  let size = measure(pitch);

  while (pitch > GRID.minPitch && (size.width > maxWidth || size.height > maxHeight)) {
    pitch -= 1;
    size = measure(pitch);
  }

  const x = area.x + Math.floor((area.width - size.width) / 2);
  const y = area.y + Math.floor((area.height - size.height - footerHeight) / 2);

  return {
    blocksPerRow,
    blockRows,
    pitch,
    ...size,
    x,
    y,
    footer: computeFooter(scale, footerLines, y + size.height),
  };
}

export function fitBlock(
  area: Rect,
  scale: number,
  contentHeight: number,
  footerLines: number,
  sideMarginPt: number,
): BlockLayout {
  const margin = Math.round(sideMarginPt * scale);
  const footerHeight = computeFooter(scale, footerLines, 0).height;
  const height = Math.min(contentHeight, area.height - footerHeight);
  const y = area.y + Math.floor((area.height - height - footerHeight) / 2);

  return {
    x: area.x + margin,
    y,
    width: area.width - margin * 2,
    height,
    footer: computeFooter(scale, footerLines, y + height),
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
