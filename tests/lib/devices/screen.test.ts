import { describe, expect, it } from "vitest";

import { DEFAULT_DESKTOP_ID } from "@/constants/devices/desktop";
import { DEFAULT_MODEL_ID } from "@/constants/devices/iphone";
import { DEVICE_FIELDS } from "@/constants/templates/shared/common-fields";
import { deviceKindOf, findDevice, screenRegions, thumbnailDevice } from "@/lib/devices/screen";
import { isFieldVisible, presentOptionValues } from "@/lib/templates/options";

describe("screen resolution", () => {
  it("defaults to iPhone when no screen is set", () => {
    expect(deviceKindOf({})).toBe("iphone");
    expect(findDevice({ model: DEFAULT_MODEL_ID })?.kind).toBe("iphone");
  });

  it("uses the display option on desktop", () => {
    const device = findDevice({ screen: "desktop", display: DEFAULT_DESKTOP_ID, model: DEFAULT_MODEL_ID });

    expect(device?.id).toBe(DEFAULT_DESKTOP_ID);
    expect(screenRegions(device!, { desktopPosition: "right" }).kind).toBe("desktop");
  });

  it("returns null for an unknown display", () => {
    expect(findDevice({ screen: "desktop", display: "crt" })).toBeNull();
  });

  it("keeps iPhone thumbnails at point size and desktop thumbnails small", () => {
    const iphone = findDevice({ model: DEFAULT_MODEL_ID })!;
    const desktop = findDevice({ screen: "desktop", display: "studiodisplay" })!;

    expect(thumbnailDevice(iphone).pxWidth).toBe(iphone.ptWidth);
    expect(thumbnailDevice(desktop).pxWidth).toBeLessThan(desktop.ptWidth);
  });

  it("shows iPhone and desktop fields only for their screen", () => {
    const visible = (screen: string) =>
      DEVICE_FIELDS.filter((field) => isFieldVisible(field, { screen })).map((field) => field.key);

    expect(visible("iphone")).toEqual(["screen", "model", "widgets"]);
    expect(visible("desktop")).toEqual(["screen", "display", "desktopPosition", "desktopSize"]);
  });

  it("reads only the device options a sample request names", () => {
    const values = presentOptionValues(DEVICE_FIELDS, new URLSearchParams("screen=desktop&display=bogus"), "2026-12-19");
    expect(values).toEqual({ screen: "desktop", display: DEFAULT_DESKTOP_ID });
  });
});
