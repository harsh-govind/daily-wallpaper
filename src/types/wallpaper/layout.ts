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

export type GridFooterLayout = {
  y: number;
  primarySize: number;
  lineGap: number;
  secondarySize: number;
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
  footer: GridFooterLayout;
};
