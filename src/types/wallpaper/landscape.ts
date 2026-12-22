import type { FooterLayout, Rect } from "@/types/wallpaper/layout";

export type GridArrange = "flow" | "lines";

export type GridShape = {
  columns: number;
  rows: number;
  byColumn: boolean;
};

export type GridShapeInput = {
  count: number;
  columns: number;
  arrange: GridArrange;
  width: number;
  height: number;
  maxPitch: number;
};

export type MonthsPerRowInput = {
  count: number;
  width: number;
  height: number;
  blockWidth: number;
  blockHeight: number;
  gapX: number;
  gapY: number;
};

export type BesideInput = {
  area: Rect;
  scale: number;
  contentWidth: number;
  lines: string[];
};

export type BesideLayout = {
  x: number;
  footer: FooterLayout;
};
