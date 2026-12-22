import type { FooterLayout, Rect } from "@/types/wallpaper/layout";

/** "flow" cells can wrap anywhere; "lines" cells mean something per row, like a week. */
export type GridArrange = "flow" | "lines";

export type GridShape = {
  columns: number;
  rows: number;
  /** Fill down each column instead of across each row. */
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

/** Block and gap sizes are in cells. */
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
