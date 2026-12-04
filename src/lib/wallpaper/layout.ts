import type { ScreenClass } from "./devices";

export const LOCK_SCREEN_PT = {
  dateTop: 57,
  dateHeight: 22,
  clockTop: 95,
  clockBottom: 174,
  widgetsTop: 186,
  widgetsBottom: 258,
  controlsBottom: 24,
  controlsHeight: 50,
  controlsInset: 79,
  bottomWidgetsGap: 22,
  bottomWidgetsHeight: 76,
} as const;

export type WidgetPlacement = "top" | "none" | "bottom";

export const WIDGET_PLACEMENTS: { id: WidgetPlacement; label: string }[] = [
  { id: "top", label: "Under clock" },
  { id: "none", label: "No widgets" },
  { id: "bottom", label: "Bottom (iOS 26)" },
];

export function parseWidgetPlacement(value: string | null | undefined): WidgetPlacement {
  return value === "none" || value === "bottom" ? value : "top";
}

const CLEARANCE_TOP_PT = 20;
const CLEARANCE_BOTTOM_PT = 18;

const MAX_GRID_WIDTH_RATIO = 0.62;
const DOT_RATIO = 0.72;

export const GRID_COLUMNS = 15;

const FOOTER_PT = {
  gapAboveFooter: 20,
  primarySize: 15,
  lineGap: 7,
  secondarySize: 12,
} as const;

export type Rect = { x: number; y: number; width: number; height: number };

export type LockScreenRegions = {
  scale: number;
  date: Rect;
  clock: Rect;
  widgets: Rect | null;
  flashlight: Rect;
  camera: Rect;
  safeZone: Rect;
};

export type GridLayout = {
  columns: number;
  rows: number;
  dot: number;
  gap: number;
  pitch: number;
  x: number;
  y: number;
  width: number;
  height: number;
  footer: {
    y: number;
    primarySize: number;
    lineGap: number;
    secondarySize: number;
    height: number;
  };
};

export function getLockScreenRegions(
  screen: ScreenClass,
  widgetPlacement: WidgetPlacement = "top",
): LockScreenRegions {
  const scale = screen.pxWidth / screen.ptWidth;
  const px = (pt: number) => Math.round(pt * scale);
  const top = screen.safeTop;
  const bottom = screen.ptHeight - screen.safeBottom;
  const centered = (widthPt: number, topPt: number, heightPt: number): Rect => ({
    x: px((screen.ptWidth - widthPt) / 2),
    y: px(topPt),
    width: px(widthPt),
    height: px(heightPt),
  });
  const controlsTop = bottom - LOCK_SCREEN_PT.controlsBottom - LOCK_SCREEN_PT.controlsHeight;
  const controlSize = LOCK_SCREEN_PT.controlsHeight;
  const widgetWidth = Math.min(316, screen.ptWidth - 60);
  const bottomWidgetsTop =
    controlsTop - LOCK_SCREEN_PT.bottomWidgetsGap - LOCK_SCREEN_PT.bottomWidgetsHeight;
  const safeTopPt =
    top +
    (widgetPlacement === "top" ? LOCK_SCREEN_PT.widgetsBottom : LOCK_SCREEN_PT.clockBottom) +
    CLEARANCE_TOP_PT;
  const safeBottomPt =
    (widgetPlacement === "bottom" ? bottomWidgetsTop : controlsTop) - CLEARANCE_BOTTOM_PT;
  const widgets =
    widgetPlacement === "top"
      ? centered(
          widgetWidth,
          top + LOCK_SCREEN_PT.widgetsTop,
          LOCK_SCREEN_PT.widgetsBottom - LOCK_SCREEN_PT.widgetsTop,
        )
      : widgetPlacement === "bottom"
        ? centered(widgetWidth, bottomWidgetsTop, LOCK_SCREEN_PT.bottomWidgetsHeight)
        : null;

  return {
    scale,
    date: centered(200, top + LOCK_SCREEN_PT.dateTop, LOCK_SCREEN_PT.dateHeight),
    clock: centered(
      Math.min(300, screen.ptWidth - 60),
      top + LOCK_SCREEN_PT.clockTop,
      LOCK_SCREEN_PT.clockBottom - LOCK_SCREEN_PT.clockTop,
    ),
    widgets,
    flashlight: {
      x: px(LOCK_SCREEN_PT.controlsInset - controlSize / 2),
      y: px(controlsTop),
      width: px(controlSize),
      height: px(controlSize),
    },
    camera: {
      x: px(screen.ptWidth - LOCK_SCREEN_PT.controlsInset - controlSize / 2),
      y: px(controlsTop),
      width: px(controlSize),
      height: px(controlSize),
    },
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
  widgetPlacement: WidgetPlacement = "top",
): GridLayout {
  const { scale, safeZone } = getLockScreenRegions(screen, widgetPlacement);
  const px = (pt: number) => Math.round(pt * scale);
  const columns = GRID_COLUMNS;
  const rows = Math.max(1, Math.ceil(dotCount / columns));
  const footerGap = px(FOOTER_PT.gapAboveFooter);
  const primarySize = px(FOOTER_PT.primarySize);
  const lineGap = px(FOOTER_PT.lineGap);
  const secondarySize = px(FOOTER_PT.secondarySize);
  const footerHeight = primarySize + lineGap + secondarySize;
  const maxWidth = Math.floor(screen.pxWidth * MAX_GRID_WIDTH_RATIO);
  const maxHeight = safeZone.height - footerGap - footerHeight;
  const span = (count: number) => count - (1 - DOT_RATIO);
  let pitch = Math.floor(Math.min(maxWidth / span(columns), maxHeight / span(rows)));
  let dot = 0;
  let gap = 0;

  for (; pitch > 2; pitch -= 1) {
    dot = Math.round(pitch * DOT_RATIO);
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
