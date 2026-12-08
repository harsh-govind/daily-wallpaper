import { describe, expect, it } from "vitest";

import { mixColors, readableTextOn, relativeLuminance, withAlpha } from "@/lib/wallpaper/colors";

describe("colors", () => {
  it("computes relative luminance at the extremes", () => {
    expect(relativeLuminance("#000000")).toBe(0);
    expect(relativeLuminance("#ffffff")).toBeCloseTo(1);
  });

  it("mixes two colors", () => {
    expect(mixColors("#000000", "#ffffff", 0.5)).toBe("#808080");
    expect(mixColors("#123456", "#abcdef", 0)).toBe("#123456");
  });

  it("picks the more readable text color", () => {
    expect(readableTextOn("#0a0a0a", "#ffffff", "#000000")).toBe("#ffffff");
    expect(readableTextOn("#f5f5f5", "#ffffff", "#000000")).toBe("#000000");
  });

  it("formats alpha colors", () => {
    expect(withAlpha("#ff0000", 0.5)).toMatch(/^(rgba\(255, ?0, ?0, ?0\.5\)|#ff000080)$/);
  });
});
