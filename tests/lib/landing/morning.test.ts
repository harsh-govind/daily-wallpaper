import { describe, expect, it } from "vitest";

import { DEFAULT_MODEL_ID } from "@/constants/devices/iphone";
import { MORNING_PUSH, MORNING_STEPS } from "@/constants/landing/morning";
import { findIphoneModel } from "@/lib/devices/iphone";
import { clockColumns, isYearTurn, morningDays, morningFrames, morningRing } from "@/lib/landing/morning";
import { todayCellRect, yearProgressGrid } from "@/lib/templates/year-grid";
import type { IphoneModel } from "@/types/devices/iphone";

const device = findIphoneModel(DEFAULT_MODEL_ID) as IphoneModel;
const percent = (value: string) => Number.parseFloat(value);

describe("morning days", () => {
  it("dissolves from yesterday to today on an ordinary day", () => {
    expect(morningDays("2026-12-10")).toEqual({
      fromKey: "2026-12-09",
      toKey: "2026-12-10",
      wipe: false,
      dayNumber: 344,
    });
  });

  it("previews the new year from 31 December", () => {
    expect(morningDays("2026-12-31")).toEqual({
      fromKey: "2026-12-31",
      toKey: "2027-01-01",
      wipe: true,
      dayNumber: 1,
    });
  });

  it("shows the same wipe on 1 January", () => {
    expect(morningDays("2027-01-01")).toEqual({
      fromKey: "2026-12-31",
      toKey: "2027-01-01",
      wipe: true,
      dayNumber: 1,
    });
  });

  it("only treats 31 December and 1 January as the year turn", () => {
    expect(isYearTurn("2026-12-31")).toBe(true);
    expect(isYearTurn("2027-01-01")).toBe(true);
    expect(isYearTurn("2026-12-30")).toBe(false);
    expect(isYearTurn("2027-01-02")).toBe(false);
  });

  it("counts a leap day", () => {
    expect(morningDays("2028-12-31").toKey).toBe("2029-01-01");
    expect(morningDays("2028-12-30").dayNumber).toBe(365);
  });

  it("falls back to a real date for a broken key", () => {
    const days = morningDays("not-a-date");

    expect(days.toKey).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe("morning frames", () => {
  it("requests real sample renders for both days", () => {
    const frames = morningFrames("2026-12-10", device);

    expect(frames.fromSrc).toBe("/api/templates/year-progress/v1?sample=1&date=2026-12-09");
    expect(frames.toSrc).toBe("/api/templates/year-progress/v1?sample=1&date=2026-12-10");
    expect(frames.dateLabel).toBe("Thursday, December 10");
  });
});

describe("morning ring", () => {
  it("centres the push on today's dot", () => {
    const rect = todayCellRect(device, "2026-12-10");
    const ring = morningRing(device, "2026-12-10");

    expect(percent(ring.left)).toBeCloseTo(((rect.x + rect.width / 2) / device.pxWidth) * 100, 5);
    expect(percent(ring.top)).toBeCloseTo(((rect.y + rect.height / 2) / device.pxHeight) * 100, 5);
    expect(ring.origin).toBe(`${ring.left} ${ring.top}`);
  });

  it("draws the ring outside the dot and inside its neighbours", () => {
    const grid = yearProgressGrid(device, 2026);
    const ring = morningRing(device, "2026-12-10");
    const endRadius = (percent(ring.endSize) / 100) * device.pxWidth / 2;

    expect(endRadius).toBeGreaterThan(grid.dot / 2);
    expect(endRadius).toBeLessThan(grid.pitch - grid.dot / 2);
    expect(percent(ring.zoomSize) / percent(ring.endSize)).toBeCloseTo(MORNING_PUSH.scale, 5);
  });

  it("puts the day label to the right of the zoomed ring", () => {
    const ring = morningRing(device, "2027-01-01");

    expect(percent(ring.labelLeft)).toBeGreaterThan(percent(ring.left) + percent(ring.zoomSize) / 2);
    expect(percent(ring.labelLeft)).toBeLessThan(100);
  });

  it("clips the push to whole dot columns and rows of the grid", () => {
    const grid = yearProgressGrid(device, 2026);
    const ring = morningRing(device, "2026-12-10");
    const insets = ring.clip.slice("inset(".length, -1).split(" ").map(percent);
    const [top, right, bottom, left] = insets;
    const clipLeft = (left / 100) * device.pxWidth;
    const clipRight = device.pxWidth - (right / 100) * device.pxWidth;
    const clipBottom = device.pxHeight - (bottom / 100) * device.pxHeight;
    const columnOffset = (clipLeft + grid.gap / 2 - grid.x) / grid.pitch;

    expect(columnOffset).toBeCloseTo(Math.round(columnOffset), 5);
    expect(clipLeft).toBeGreaterThanOrEqual(grid.x - grid.gap);
    expect(clipRight).toBeLessThanOrEqual(grid.x + grid.width + grid.gap);
    expect(clipBottom).toBeLessThan(grid.footer.y);
    expect(top).toBeGreaterThan(0);
  });
});

describe("clock columns", () => {
  it("rolls only the digits that change", () => {
    const columns = clockColumns(MORNING_STEPS.map((step) => step.time));

    expect(columns.map((column) => column.values)).toEqual([["0"], ["5", "6"], [":"], ["5", "0"], ["7", "0", "1"]]);
    expect(columns[4].positions).toEqual([0, 1, 1, 2]);
    expect(columns[1].positions).toEqual([0, 1, 1, 1]);
  });

  it("keeps rolling forward when a digit comes back", () => {
    expect(clockColumns(["1", "2", "1"])[0]).toEqual({ values: ["1", "2", "1"], positions: [0, 1, 2] });
  });

  it("handles an empty list", () => {
    expect(clockColumns([])).toEqual([]);
  });
});
