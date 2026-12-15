import type { CSSProperties } from "react";
import { describe, expect, it } from "vitest";

import { HUE_FALLBACK, LANDING_THEME_PALETTES, MIN_SIGNAL_CONTRAST } from "@/constants/landing/color";
import {
  contrastRatio,
  gamutMapOklch,
  hexToRgb,
  isInSrgbGamut,
  landingStyle,
  oklchToLinearSrgb,
  oklchToSrgb,
  relativeLuminance,
  rgbToHex,
  signalCss,
  signalHex,
  signalOklch,
} from "@/lib/landing/color";
import { allowedHues } from "@/lib/landing/today";
import type { LandingTheme } from "@/types/landing/color";

const THEMES: LandingTheme[] = ["dark", "light"];

describe("colour maths", () => {
  it("round-trips hex colours", () => {
    expect(rgbToHex(hexToRgb("#e9e9e5"))).toBe("#e9e9e5");
    expect(rgbToHex(hexToRgb("#39D353"))).toBe("#39d353");
  });

  it("matches WCAG luminance and contrast references", () => {
    expect(relativeLuminance(hexToRgb("#ffffff"))).toBeCloseTo(1, 5);
    expect(relativeLuminance(hexToRgb("#000000"))).toBe(0);
    expect(contrastRatio(hexToRgb("#ffffff"), hexToRgb("#000000"))).toBeCloseTo(21, 5);
    expect(contrastRatio(hexToRgb("#777777"), hexToRgb("#ffffff"))).toBeCloseTo(4.48, 2);
  });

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
    expect(signalCss(152, "dark")).toBe("oklch(0.72 0.17 152)");
    expect(signalCss(152, "light")).toBe("oklch(0.58 0.19 152)");
    expect(signalHex(HUE_FALLBACK, "dark")).toMatch(/^#[0-9a-f]{6}$/);
  });

  it("builds landing style variables", () => {
    const style: CSSProperties = landingStyle(152);

    expect(style).toEqual({ "--hue": "152" });
    expect(landingStyle(152, "#ff7a45")).toEqual({ "--hue": "152", "--lp-pick": "#ff7a45" });
  });
});

describe("signal contrast", () => {
  it.each(THEMES)("every allowed hue reaches 3:1 against the %s background", (theme) => {
    const background = hexToRgb(LANDING_THEME_PALETTES[theme].bg);
    const hues = [...new Set([...allowedHues(true), ...allowedHues(false), HUE_FALLBACK])];
    const failing = hues.filter(
      (hue) => contrastRatio(oklchToSrgb(signalOklch(hue, theme)), background) < MIN_SIGNAL_CONTRAST,
    );

    expect(hues.length).toBeGreaterThan(200);
    expect(failing).toEqual([]);
  });

  it("keeps secondary ink readable on both backgrounds", () => {
    for (const theme of THEMES) {
      const palette = LANDING_THEME_PALETTES[theme];
      expect(contrastRatio(hexToRgb(palette.ink2), hexToRgb(palette.bg))).toBeGreaterThanOrEqual(7);
      expect(contrastRatio(hexToRgb(palette.ink3), hexToRgb(palette.bg))).toBeGreaterThanOrEqual(3);
    }
  });
});
