import { describe, expect, it } from "vitest";

import { landscapeGridShape, landscapeMonthsPerRow, placeBeside } from "@/lib/wallpaper/landscape";
import { fitDotGrid } from "@/lib/wallpaper/layout";

const AREA = { width: 1200, height: 600, maxPitch: 80 };

describe("landscape grids", () => {
  it("turns tall grids with meaningful lines on their side", () => {
    expect(landscapeGridShape({ ...AREA, count: 366, columns: 7, arrange: "lines" })).toEqual({ columns: 53, rows: 7, byColumn: true });
    expect(landscapeGridShape({ ...AREA, count: 4680, columns: 52, arrange: "lines" })).toEqual({ columns: 90, rows: 52, byColumn: true });
  });

  it("leaves grids that are already wide alone", () => {
    expect(landscapeGridShape({ ...AREA, count: 40, columns: 10, arrange: "lines" })).toEqual({ columns: 10, rows: 4, byColumn: false });
  });

  it("reflows free grids to fill a wide area", () => {
    for (const count of [1, 7, 24, 60, 91, 365, 1000]) {
      const { columns, rows } = landscapeGridShape({ ...AREA, count, columns: 10, arrange: "flow" });

      expect(columns * rows, String(count)).toBeGreaterThanOrEqual(count);
      expect(columns, String(count)).toBeGreaterThanOrEqual(rows);
      expect(columns * (rows - 1), String(count)).toBeLessThan(count);
    }
  });

  it("keeps every cell inside the area, including short last columns", () => {
    const area = { x: 100, y: 50, width: 1200, height: 600 };
    const grid = fitDotGrid({
      area, screenWidth: area.width, scale: 1, count: 16, columns: 3, rows: 7, widthRatio: 1, dotRatio: 0.7, footerLines: 2, maxPitch: 60,
    });

    expect(grid.rows).toBe(7);
    expect(grid.pitch).toBeLessThanOrEqual(60);
    expect(grid.y + grid.height + grid.footer.height).toBeLessThanOrEqual(area.y + area.height);
  });
});

describe("landscape months", () => {
  const block = { blockWidth: 7, blockHeight: 7.5, gapX: 1.6, gapY: 1.1, width: 1200, height: 600 };

  it("lays months out wider than tall", () => {
    expect(landscapeMonthsPerRow({ ...block, count: 1 })).toBe(1);
    expect(landscapeMonthsPerRow({ ...block, count: 3 })).toBe(3);
    expect(landscapeMonthsPerRow({ ...block, count: 12 })).toBeGreaterThanOrEqual(4);
  });
});

describe("text beside content", () => {
  const area = { x: 0, y: 0, width: 800, height: 400 };

  it("centers content and text as one group", () => {
    const { x, footer } = placeBeside({ area, scale: 1, contentWidth: 300, lines: ["December", "Week 52"] });
    const right = footer.beside!.x + footer.beside!.width;

    expect(footer.beside!.x).toBeGreaterThan(x + 300);
    expect(Math.abs(x - (area.width - right))).toBeLessThanOrEqual(1);
  });

  it("shrinks long text to stay in the area", () => {
    const { x, footer } = placeBeside({ area, scale: 1, contentWidth: 400, lines: ["A fairly long headline for the day"] });

    expect(x).toBeGreaterThanOrEqual(0);
    expect(footer.beside!.x + footer.beside!.width).toBeLessThanOrEqual(area.width);
    expect(footer.primarySize).toBeLessThan(30);
  });

  it("centers the content alone when there is no text", () => {
    expect(placeBeside({ area, scale: 1, contentWidth: 300, lines: [] }).x).toBe(250);
  });
});
