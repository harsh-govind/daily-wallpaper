import type { DeviceModel } from "@/types/devices/device";

export type ScreenCutout = "dynamicIsland" | "notch" | "none";

export type ScreenClass = {
  ptWidth: number;
  ptHeight: number;
  pxWidth: number;
  pxHeight: number;
  safeTop: number;
  safeBottom: number;
  cutout: ScreenCutout;
};

export type IphoneModel = DeviceModel & {
  kind: "iphone";
  year: number;
};
