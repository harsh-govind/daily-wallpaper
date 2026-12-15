import type { HueBand, LandingTheme, OklchColor, ThemePalette } from "@/types/landing/color";

export const HUE_FALLBACK = 145;

export const LANDING_CSS_VARS = {
  hue: "--hue",
  pick: "--lp-pick",
} as const;

export const HUE_EXCLUDED_BANDS: readonly HueBand[] = [
  [250, 320],
  [75, 125],
];

export const LAUNCH_HUE_BAND: HueBand = [15, 40];

export const LAUNCH_BAND_ENABLED = true;

export const LAUNCH_WEEK_LAST_DAY = "2027-01-16";

export const HUE_DEGREES = 360;

export const HUE_SEQUENCE_STEP = 0.6180339887498949;

export const SIGNAL_OKLCH: Record<LandingTheme, Omit<OklchColor, "h">> = {
  dark: { l: 0.72, c: 0.17 },
  light: { l: 0.58, c: 0.19 },
};

export const LANDING_THEME_PALETTES: Record<LandingTheme, ThemePalette> = {
  dark: {
    bg: "#000000",
    surface: "#0A0A0A",
    line: "#1C1C1C",
    ink: "#F2F2F2",
    ink2: "#A1A1A1",
    ink3: "#6B6B6B",
    dotPast: "#EDEDED",
    dotOff: "#222222",
  },
  light: {
    bg: "#E9E9E5",
    surface: "#F4F4F1",
    line: "#D2D2CD",
    ink: "#0A0A0A",
    ink2: "#4A4A47",
    ink3: "#737370",
    dotPast: "#141414",
    dotOff: "#CFCFCA",
  },
};

export const LANDING_FRAME_COLORS = {
  frame: "#000000",
  edge: "#2A2A2A",
} as const;

export const MIN_SIGNAL_CONTRAST = 3;

export const OKLAB_TO_LMS = [
  [1, 0.3963377774, 0.2158037573],
  [1, -0.1055613458, -0.0638541728],
  [1, -0.0894841775, -1.291485548],
] as const;

export const LMS_TO_LINEAR_SRGB = [
  [4.0767416621, -3.3077115913, 0.2309699292],
  [-1.2684380046, 2.6097574011, -0.3413193965],
  [-0.0041960863, -0.7034186147, 1.707614701],
] as const;

export const LUMINANCE_WEIGHTS = [0.2126, 0.7152, 0.0722] as const;

export const SRGB_TRANSFER = {
  decodeThreshold: 0.04045,
  encodeThreshold: 0.0031308,
  linearSlope: 12.92,
  offset: 0.055,
  scale: 1.055,
  exponent: 2.4,
} as const;

export const CONTRAST_FLARE = 0.05;

export const GAMUT_SEARCH_STEPS = 24;

export const GAMUT_EPSILON = 1e-6;
