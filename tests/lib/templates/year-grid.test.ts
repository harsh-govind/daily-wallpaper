import { describe, expect, it } from "vitest";

import { DEFAULT_MODEL_ID } from "@/constants/devices/iphone";
import { findIphoneModel } from "@/lib/devices/iphone";
import { todayCellRect, yearProgressGrid } from "@/lib/templates/year-grid";
import { getLockScreenRegions } from "@/lib/wallpaper/layout";
import type { IphoneModel } from "@/types/devices/iphone";

const device = findIphoneModel(DEFAULT_MODEL_ID) as IphoneModel;

describe("year progress grid", () => {
  it("lays 2026 out as 15 columns of dots", () => {
    const grid = yearProgressGrid(device, 2026);

    expect(grid.columns).toBe(15);
    expect(grid.rows).toBe(25);
    expect(yearProgressGrid(device, 2028).rows).toBe(25);
  });

  it("places 1 January at the top-left cell", () => {
    const grid = yearProgressGrid(device, 2026);
    expect(todayCellRect(device, "2026-01-01")).toEqual({ x: grid.x, y: grid.y, width: grid.dot, height: grid.dot });
  });

  it("places 10 December on row 23, column 14", () => {
    const grid = yearProgressGrid(device, 2026);
    const rect = todayCellRect(device, "2026-12-10");

    expect(rect.x).toBe(grid.x + 13 * grid.pitch);
    expect(rect.y).toBe(grid.y + 22 * grid.pitch);
  });

  it("keeps 31 December inside the safe zone", () => {
    const safe = getLockScreenRegions(device).safeZone;
    const rect = todayCellRect(device, "2026-12-31");

    expect(rect.x).toBeGreaterThanOrEqual(safe.x);
    expect(rect.x + rect.width).toBeLessThanOrEqual(safe.x + safe.width);
    expect(rect.y).toBeGreaterThanOrEqual(safe.y);
    expect(rect.y + rect.height).toBeLessThanOrEqual(safe.y + safe.height);
  });

  it("adapts to thumbnails and widget placement", () => {
    const thumb = { ...device, pxWidth: device.ptWidth, pxHeight: device.ptHeight };
    const full = todayCellRect(device, "2026-12-10");
    const small = todayCellRect(thumb, "2026-12-10");

    expect(small.width).toBeLessThan(full.width);
    expect(small.x / thumb.pxWidth).toBeCloseTo(full.x / device.pxWidth, 1);
    expect(todayCellRect(device, "2026-12-10", "none").y).not.toBe(full.y);
  });
});
