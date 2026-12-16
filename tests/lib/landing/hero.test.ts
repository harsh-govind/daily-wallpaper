import { describe, expect, it } from "vitest";
import { deviceFrameStyle, screenRadiusPt } from "@/lib/landing/hero";
import { findIphoneModel } from "@/lib/devices/iphone";


describe("deviceFrameStyle", () => {
  it("draws the iPhone 16 Pro at one CSS pixel per point", () => {
    const device = findIphoneModel("iphone16pro");

    if (!device) {
      throw new Error("missing model");
    }

    const style = deviceFrameStyle(device);
    expect(style.maxWidth).toBe("426px");
    expect(style.screen.aspectRatio).toBe("1206 / 2622");
    expect(screenRadiusPt(device)).toBe(62);
    expect(parseFloat(style.frame.borderRadius)).toBeGreaterThan(parseFloat(style.screen.borderRadius));
  });

  it("falls back to a default radius for unknown screens", () => {
    expect(
      screenRadiusPt({ ptWidth: 1, ptHeight: 2, pxWidth: 3, pxHeight: 6, safeTop: 0, safeBottom: 0, cutout: "none" }),
    ).toBe(47);
  });
});
