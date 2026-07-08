import type { DeviceSpec } from "@/types/templates/github";

const NOTCH_TOP_MARGIN_RATIO = 0.3;
const DYNAMIC_ISLAND_TOP_MARGIN_RATIO = 0.23;
const LOCK_SCREEN_BOTTOM_MARGIN_RATIO = 0.14;

export const DEFAULT_GITHUB_WALLPAPER_MODEL = "iphone13";
export const GITHUB_API_USER_AGENT = "wallpaper-garden";
export const GITHUB_WALLPAPER_CACHE_CONTROL = "public, max-age=300, s-maxage=3600";

export const GITHUB_USERNAME_QUERY_PARAMS = [
  "username",
  "user",
  "github",
  "githubUsername",
] as const;

export const GITHUB_USERNAME_PATTERN = /^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i;

export const GITHUB_CONTRIBUTION_LEVELS = [
  "#161b22",
  "#0e4429",
  "#006d32",
  "#26a641",
  "#39d353",
] as const;

export const GITHUB_FUTURE_DAY_COLOR = "#202020";

export const GITHUB_CONTRIBUTION_LEVEL_BY_NAME: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

export const IPHONE_MODELS: Record<string, DeviceSpec> = {
  iphone11: createIphoneSpec("iPhone 11", 828, 1792, "notch"),
  iphone11pro: createIphoneSpec("iPhone 11 Pro", 1125, 2436, "notch"),
  iphone11promax: createIphoneSpec("iPhone 11 Pro Max", 1242, 2688, "notch"),
  iphone12: createIphoneSpec("iPhone 12", 1170, 2532, "notch"),
  iphone12mini: createIphoneSpec("iPhone 12 mini", 1080, 2340, "notch"),
  iphone12pro: createIphoneSpec("iPhone 12 Pro", 1170, 2532, "notch"),
  iphone12promax: createIphoneSpec("iPhone 12 Pro Max", 1284, 2778, "notch"),
  iphone13: createIphoneSpec("iPhone 13", 1170, 2532, "notch"),
  iphone13mini: createIphoneSpec("iPhone 13 mini", 1080, 2340, "notch"),
  iphone13pro: createIphoneSpec("iPhone 13 Pro", 1170, 2532, "notch"),
  iphone13promax: createIphoneSpec("iPhone 13 Pro Max", 1284, 2778, "notch"),
  iphone14: createIphoneSpec("iPhone 14", 1170, 2532, "notch"),
  iphone14plus: createIphoneSpec("iPhone 14 Plus", 1284, 2778, "notch"),
  iphone14pro: createIphoneSpec("iPhone 14 Pro", 1179, 2556, "dynamicIsland"),
  iphone14promax: createIphoneSpec("iPhone 14 Pro Max", 1290, 2796, "dynamicIsland"),
  iphone15: createIphoneSpec("iPhone 15", 1179, 2556, "dynamicIsland"),
  iphone15plus: createIphoneSpec("iPhone 15 Plus", 1290, 2796, "dynamicIsland"),
  iphone15pro: createIphoneSpec("iPhone 15 Pro", 1179, 2556, "dynamicIsland"),
  iphone15promax: createIphoneSpec("iPhone 15 Pro Max", 1290, 2796, "dynamicIsland"),
  iphone16: createIphoneSpec("iPhone 16", 1179, 2556, "dynamicIsland"),
  iphone16plus: createIphoneSpec("iPhone 16 Plus", 1290, 2796, "dynamicIsland"),
  iphone16pro: createIphoneSpec("iPhone 16 Pro", 1206, 2622, "dynamicIsland"),
  iphone16promax: createIphoneSpec("iPhone 16 Pro Max", 1320, 2868, "dynamicIsland"),
};

export function createIphoneSpec(
  label: string,
  width: number,
  height: number,
  screenCutout: "notch" | "dynamicIsland" = "notch",
): DeviceSpec {
  const topMarginRatio =
    screenCutout === "dynamicIsland"
      ? DYNAMIC_ISLAND_TOP_MARGIN_RATIO
      : NOTCH_TOP_MARGIN_RATIO;

  return {
    height,
    label,
    lockScreenBottomMargin: Math.round(height * LOCK_SCREEN_BOTTOM_MARGIN_RATIO),
    lockScreenTopMargin: Math.round(height * topMarginRatio),
    width,
  };
}
