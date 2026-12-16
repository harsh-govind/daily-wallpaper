import { describe, expect, it } from "vitest";

import { HUE_FALLBACK } from "@/constants/landing/color";
import {
  gamutMapOklch,
  isInSrgbGamut,
  oklchToLinearSrgb,
  oklchToSrgb,
  rgbToHex,
  signalHex,
  signalOklch,
} from "@/lib/landing/color";

describe("colour maths", () => {
  it("converts OKLCH white and black", () => {
    expect(rgbToHex(oklchToSrgb({ l: 1, c: 0, h: 0 }))).toBe("#ffffff");
    expect(rgbToHex(oklchToSrgb({ l: 0, c: 0, h: 0 }))).toBe("#000000");
  });

  it("gamut maps out-of-range colours by reducing chroma only", () => {
    const wide = { l: 0.72, c: 0.4, h: 145 };
    const mapped = gamutMapOklch(wide);

    expect(isInSrgbGamut(oklchToLinearSrgb(wide))).toBe(false);
    expect(isInSrgbGamut(oklchToLinearSrgb(mapped))).toBe(true);
    expect(mapped.l).toBe(wide.l);
    expect(mapped.h).toBe(wide.h);
    expect(mapped.c).toBeLessThan(wide.c);
  });

  it("formats the signal for CSS and hex", () => {
    expect(signalOklch(152, "dark")).toEqual({ l: 0.72, c: 0.17, h: 152 });
    expect(signalHex(HUE_FALLBACK, "dark")).toMatch(/^#[0-9a-f]{6}$/);
  });
});
