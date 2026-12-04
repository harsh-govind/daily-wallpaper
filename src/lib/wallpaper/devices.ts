
export type ScreenClass = {
  ptWidth: number;
  ptHeight: number;
  pxWidth: number;
  pxHeight: number;
  safeTop: number;
  safeBottom: number;
  cutout: "dynamicIsland" | "notch" | "none";
};

export type IphoneModel = ScreenClass & {
  id: string;
  label: string;
  year: number;
};

const SCREENS = {
  se: { ptWidth: 375, ptHeight: 667, pxWidth: 750, pxHeight: 1334, safeTop: 20, safeBottom: 0, cutout: "none" },
  x: { ptWidth: 375, ptHeight: 812, pxWidth: 1125, pxHeight: 2436, safeTop: 44, safeBottom: 34, cutout: "notch" },
  xsMax: { ptWidth: 414, ptHeight: 896, pxWidth: 1242, pxHeight: 2688, safeTop: 44, safeBottom: 34, cutout: "notch" },
  xr: { ptWidth: 414, ptHeight: 896, pxWidth: 828, pxHeight: 1792, safeTop: 48, safeBottom: 34, cutout: "notch" },
  mini: { ptWidth: 375, ptHeight: 812, pxWidth: 1080, pxHeight: 2340, safeTop: 50, safeBottom: 34, cutout: "notch" },
  p390: { ptWidth: 390, ptHeight: 844, pxWidth: 1170, pxHeight: 2532, safeTop: 47, safeBottom: 34, cutout: "notch" },
  p428: { ptWidth: 428, ptHeight: 926, pxWidth: 1284, pxHeight: 2778, safeTop: 47, safeBottom: 34, cutout: "notch" },
  p393: { ptWidth: 393, ptHeight: 852, pxWidth: 1179, pxHeight: 2556, safeTop: 59, safeBottom: 34, cutout: "dynamicIsland" },
  p430: { ptWidth: 430, ptHeight: 932, pxWidth: 1290, pxHeight: 2796, safeTop: 59, safeBottom: 34, cutout: "dynamicIsland" },
  p402: { ptWidth: 402, ptHeight: 874, pxWidth: 1206, pxHeight: 2622, safeTop: 62, safeBottom: 34, cutout: "dynamicIsland" },
  p420: { ptWidth: 420, ptHeight: 912, pxWidth: 1260, pxHeight: 2736, safeTop: 68, safeBottom: 34, cutout: "dynamicIsland" },
  p440: { ptWidth: 440, ptHeight: 956, pxWidth: 1320, pxHeight: 2868, safeTop: 62, safeBottom: 34, cutout: "dynamicIsland" },
} as const satisfies Record<string, ScreenClass>;

function model(id: string, label: string, year: number, screen: ScreenClass): IphoneModel {
  return { id, label, year, ...screen };
}

export const IPHONE_MODELS: IphoneModel[] = [
  model("iphone17e", "iPhone 17e", 2026, SCREENS.p390),
  model("iphone17promax", "iPhone 17 Pro Max", 2025, SCREENS.p440),
  model("iphone17pro", "iPhone 17 Pro", 2025, SCREENS.p402),
  model("iphoneair", "iPhone Air", 2025, SCREENS.p420),
  model("iphone17", "iPhone 17", 2025, SCREENS.p402),
  model("iphone16e", "iPhone 16e", 2025, SCREENS.p390),
  model("iphone16promax", "iPhone 16 Pro Max", 2024, SCREENS.p440),
  model("iphone16pro", "iPhone 16 Pro", 2024, SCREENS.p402),
  model("iphone16plus", "iPhone 16 Plus", 2024, SCREENS.p430),
  model("iphone16", "iPhone 16", 2024, SCREENS.p393),
  model("iphone15promax", "iPhone 15 Pro Max", 2023, SCREENS.p430),
  model("iphone15pro", "iPhone 15 Pro", 2023, SCREENS.p393),
  model("iphone15plus", "iPhone 15 Plus", 2023, SCREENS.p430),
  model("iphone15", "iPhone 15", 2023, SCREENS.p393),
  model("iphone14promax", "iPhone 14 Pro Max", 2022, SCREENS.p430),
  model("iphone14pro", "iPhone 14 Pro", 2022, SCREENS.p393),
  model("iphone14plus", "iPhone 14 Plus", 2022, SCREENS.p428),
  model("iphone14", "iPhone 14", 2022, SCREENS.p390),
  model("iphonese3", "iPhone SE (3rd gen)", 2022, SCREENS.se),
  model("iphone13promax", "iPhone 13 Pro Max", 2021, SCREENS.p428),
  model("iphone13pro", "iPhone 13 Pro", 2021, SCREENS.p390),
  model("iphone13", "iPhone 13", 2021, SCREENS.p390),
  model("iphone13mini", "iPhone 13 mini", 2021, SCREENS.mini),
  model("iphone12promax", "iPhone 12 Pro Max", 2020, SCREENS.p428),
  model("iphone12pro", "iPhone 12 Pro", 2020, SCREENS.p390),
  model("iphone12", "iPhone 12", 2020, SCREENS.p390),
  model("iphone12mini", "iPhone 12 mini", 2020, SCREENS.mini),
  model("iphonese2", "iPhone SE (2nd gen)", 2020, SCREENS.se),
  model("iphone11promax", "iPhone 11 Pro Max", 2019, SCREENS.xsMax),
  model("iphone11pro", "iPhone 11 Pro", 2019, SCREENS.x),
  model("iphone11", "iPhone 11", 2019, SCREENS.xr),
  model("iphonexsmax", "iPhone XS Max", 2018, SCREENS.xsMax),
  model("iphonexs", "iPhone XS", 2018, SCREENS.x),
  model("iphonexr", "iPhone XR", 2018, SCREENS.xr),
];

export const DEFAULT_MODEL_ID = "iphone16pro";

const MODELS_BY_ID = new Map(IPHONE_MODELS.map((device) => [device.id, device]));

export function normalizeModelId(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function findIphoneModel(value: string | null | undefined): IphoneModel | null {
  if (!value) {
    return null;
  }

  return MODELS_BY_ID.get(normalizeModelId(value)) ?? null;
}
