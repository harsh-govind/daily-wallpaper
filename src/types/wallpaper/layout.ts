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

export type LockScreenRegions = {
  scale: number;
  date: Rect;
  clock: Rect;
  widgets: Rect | null;
  flashlight: Rect;
  camera: Rect;
  safeZone: Rect;
};

export type FooterLayout = {
  y: number;
  primarySize: number;
  secondarySize: number;
  lineGap: number;
  height: number;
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
};
