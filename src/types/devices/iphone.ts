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

export type IphoneModel = ScreenClass & {
  id: string;
  label: string;
  year: number;
};
