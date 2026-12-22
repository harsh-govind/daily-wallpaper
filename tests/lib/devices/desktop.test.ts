import { describe, expect, it } from "vitest";

import { DEFAULT_DESKTOP_ID, DESKTOP_MODELS } from "@/constants/devices/desktop";
import { DESKTOP_THUMBNAIL_WIDTH } from "@/constants/wallpaper/desktop";
import { closestDesktopModel, desktopThumbnail, findDesktopModel, groupDesktopModels } from "@/lib/devices/desktop";

describe("desktop models", () => {
  it("finds models by normalized id", () => {
    expect(findDesktopModel("MacBook-Air-13")?.id).toBe("macbookair13");
    expect(findDesktopModel(DEFAULT_DESKTOP_ID)?.kind).toBe("desktop");
    expect(findDesktopModel("iphone16pro")).toBeNull();
    expect(findDesktopModel(null)).toBeNull();
  });

  it("keeps ids unique and landscape", () => {
    expect(new Set(DESKTOP_MODELS.map((device) => device.id)).size).toBe(DESKTOP_MODELS.length);

    for (const device of DESKTOP_MODELS) {
      expect(device.pxWidth).toBeGreaterThan(device.pxHeight);
      expect(device.pxWidth / device.ptWidth).toBeCloseTo(device.pxHeight / device.ptHeight, 1);
    }
  });

  it("matches an exact resolution first", () => {
    expect(closestDesktopModel(3024, 1964).id).toBe("macbookpro14");
    expect(closestDesktopModel(1920, 1080).id).toBe("hd1080");
  });

  it("falls back to the closest aspect ratio", () => {
    expect(closestDesktopModel(1680, 1050).id).toBe("laptop1200");
    expect(closestDesktopModel(5120, 2160).id).toBe("ultrawide1440");
    expect(closestDesktopModel(2400, 1350).id).toBe("qhd1440");
  });

  it("groups models for the picker", () => {
    expect([...groupDesktopModels().keys()]).toEqual(["MacBook", "iMac and displays", "Monitors"]);
  });

  it("shrinks thumbnails to a fixed width", () => {
    const thumb = desktopThumbnail(findDesktopModel("studiodisplay")!);

    expect(thumb.pxWidth).toBe(DESKTOP_THUMBNAIL_WIDTH);
    expect(thumb.pxHeight).toBe(360);
  });
});
