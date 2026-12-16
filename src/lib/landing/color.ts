import {
  GAMUT_EPSILON,
  GAMUT_SEARCH_STEPS,
  LMS_TO_LINEAR_SRGB,
  LUMINANCE_WEIGHTS,
  OKLAB_TO_LMS,
  SIGNAL_OKLCH,
  SRGB_TRANSFER,
} from "@/constants/landing/color";
import type { LandingTheme, OklchColor, Rgb } from "@/types/landing/color";

function multiply(matrix: typeof OKLAB_TO_LMS | typeof LMS_TO_LINEAR_SRGB, vector: readonly number[]) {
  return matrix.map((row) => row[0] * vector[0] + row[1] * vector[1] + row[2] * vector[2]);
}

function toLinearChannel(value: number) {
  const { decodeThreshold, linearSlope, offset, scale, exponent } = SRGB_TRANSFER;
  return value <= decodeThreshold ? value / linearSlope : ((value + offset) / scale) ** exponent;
}

function toGammaChannel(value: number) {
  const { encodeThreshold, linearSlope, offset, scale, exponent } = SRGB_TRANSFER;
  return value <= encodeThreshold ? value * linearSlope : scale * value ** (1 / exponent) - offset;
}

function clampUnit(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function oklchToLinearSrgb({ l, c, h }: OklchColor): Rgb {
  const radians = (h * Math.PI) / 180;
  const lms = multiply(OKLAB_TO_LMS, [l, c * Math.cos(radians), c * Math.sin(radians)]).map(
    (value) => value ** 3,
  );
  const [r, g, b] = multiply(LMS_TO_LINEAR_SRGB, lms);

  return { r, g, b };
}

export function isInSrgbGamut({ r, g, b }: Rgb) {
  return [r, g, b].every((value) => value >= -GAMUT_EPSILON && value <= 1 + GAMUT_EPSILON);
}

export function gamutMapOklch(color: OklchColor): OklchColor {
  if (isInSrgbGamut(oklchToLinearSrgb(color))) {
    return color;
  }

  let low = 0;
  let high = color.c;

  for (let step = 0; step < GAMUT_SEARCH_STEPS; step += 1) {
    const middle = (low + high) / 2;

    if (isInSrgbGamut(oklchToLinearSrgb({ ...color, c: middle }))) {
      low = middle;
    } else {
      high = middle;
    }
  }

  return { ...color, c: low };
}

export function oklchToSrgb(color: OklchColor): Rgb {
  const linear = oklchToLinearSrgb(gamutMapOklch(color));

  return {
    r: clampUnit(toGammaChannel(clampUnit(linear.r))),
    g: clampUnit(toGammaChannel(clampUnit(linear.g))),
    b: clampUnit(toGammaChannel(clampUnit(linear.b))),
  };
}

export function rgbToHex({ r, g, b }: Rgb) {
  return `#${[r, g, b]
    .map((value) => Math.round(clampUnit(value) * 255).toString(16).padStart(2, "0"))
    .join("")}`;
}

export function relativeLuminance({ r, g, b }: Rgb) {
  const [red, green, blue] = [r, g, b].map(toLinearChannel);

  return LUMINANCE_WEIGHTS[0] * red + LUMINANCE_WEIGHTS[1] * green + LUMINANCE_WEIGHTS[2] * blue;
}

export function signalOklch(hue: number, theme: LandingTheme): OklchColor {
  return { ...SIGNAL_OKLCH[theme], h: hue };
}

export function signalHex(hue: number, theme: LandingTheme) {
  return rgbToHex(oklchToSrgb(signalOklch(hue, theme)));
}
