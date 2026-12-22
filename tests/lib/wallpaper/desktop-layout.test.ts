import { describe, expect, it } from "vitest";

import { DESKTOP_MODELS } from "@/constants/devices/desktop";
import { DESKTOP_LAYOUT } from "@/constants/wallpaper/desktop";
import { findDesktopModel } from "@/lib/devices/desktop";
import { getDesktopRegions } from "@/lib/wallpaper/layout";
import { parseDesktopPosition } from "@/lib/wallpaper/options";

const macbook = findDesktopModel("macbookpro14")!;

describe("desktop regions", () => {
  it("keeps the content area clear of the menu bar and dock", () => {
    for (const device of DESKTOP_MODELS) {
      for (const position of ["left", "center", "right"] as const) {
        const regions = getDesktopRegions(device, position, DESKTOP_LAYOUT.maxSize);
        const { safeZone } = regions;

        expect(safeZone.y).toBeGreaterThanOrEqual(regions.menuBar.height);
        expect(safeZone.y + safeZone.height).toBeLessThanOrEqual(regions.dock.y);
        expect(safeZone.x).toBeGreaterThan(0);
        expect(safeZone.x + safeZone.width).toBeLessThan(device.pxWidth);
      }
    }
  });

  it("centers the area by default", () => {
    const { safeZone } = getDesktopRegions(macbook);
    const leftGap = safeZone.x;
    const rightGap = macbook.pxWidth - safeZone.x - safeZone.width;

    expect(Math.abs(leftGap - rightGap)).toBeLessThanOrEqual(1);
  });

  it("is always wider than tall", () => {
    for (const device of DESKTOP_MODELS) {
      for (const position of ["left", "center", "right"] as const) {
        const { safeZone } = getDesktopRegions(device, position);
        expect(safeZone.width / safeZone.height, `${device.id} ${position}`).toBeGreaterThan(1.3);
      }
    }
  });

  it("pins the area to an edge", () => {
    const margin = Math.round(DESKTOP_LAYOUT.edgeMarginPt * (macbook.pxWidth / macbook.ptWidth));
    const left = getDesktopRegions(macbook, "left").safeZone;
    const right = getDesktopRegions(macbook, "right").safeZone;

    expect(left.x).toBe(margin);
    expect(macbook.pxWidth - right.x - right.width).toBeLessThanOrEqual(margin + 1);
  });

  it("scales content from the height of the area", () => {
    const regions = getDesktopRegions(macbook);
    expect(regions.scale).toBeCloseTo(regions.safeZone.height / DESKTOP_LAYOUT.virtualHeightPt, 5);
  });

  it("shrinks the area with the size option and clamps it", () => {
    const full = getDesktopRegions(macbook, "center", 100).safeZone;
    const half = getDesktopRegions(macbook, "center", 50).safeZone;

    expect(half.height).toBeCloseTo(full.height / 2, -1);
    expect(getDesktopRegions(macbook, "center", 10).safeZone).toEqual(
      getDesktopRegions(macbook, "center", DESKTOP_LAYOUT.minSize).safeZone,
    );
  });

  it("parses positions with a center fallback", () => {
    expect(parseDesktopPosition("left")).toBe("left");
    expect(parseDesktopPosition("diagonal")).toBe("center");
    expect(parseDesktopPosition(null)).toBe("center");
  });
});
