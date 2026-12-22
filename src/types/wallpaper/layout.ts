export type Rect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type WidgetPlacement = "top" | "none" | "bottom";

export type WidgetPlacementOption = {
  id: WidgetPlacement;
  label: string;
};

export type DesktopPosition = "left" | "center" | "right";

export type DesktopPositionOption = {
  id: DesktopPosition;
  label: string;
};

export type LockScreenRegions = {
  kind: "iphone";
  scale: number;
  date: Rect;
  clock: Rect;
  widgets: Rect | null;
  flashlight: Rect;
  camera: Rect;
  safeZone: Rect;
};

export type DesktopRegions = {
  kind: "desktop";
  scale: number;
  menuBar: Rect;
  dock: Rect;
  safeZone: Rect;
};

export type ScreenRegions = LockScreenRegions | DesktopRegions;

export type FooterLayout = {
  y: number;
  primarySize: number;
  secondarySize: number;
  lineGap: number;
  height: number;
  /** Set when the text sits beside the content instead of under it. */
  beside?: { x: number; width: number };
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
  footer: FooterLayout;
};

export type MonthsLayout = {
  blocksPerRow: number;
  blockRows: number;
  dot: number;
  gap: number;
  pitch: number;
  blockWidth: number;
  blockHeight: number;
  blockGapX: number;
  blockGapY: number;
  titleSize: number;
  titleGap: number;
  x: number;
  y: number;
  width: number;
  height: number;
  footer: FooterLayout;
};

export type BlockLayout = {
  x: number;
  y: number;
  width: number;
  height: number;
  footer: FooterLayout;
};

export type GridFitInput = {
  area: Rect;
  screenWidth: number;
  scale: number;
  count: number;
  columns: number;
  widthRatio: number;
  dotRatio: number;
  footerLines: number;
  /** Set when the last column may be short, so rows can't be derived from the count. */
  rows?: number;
  maxPitch?: number;
};

export type MonthsFitInput = Omit<GridFitInput, "columns" | "rows" | "maxPitch"> & {
  landscape?: boolean;
};
