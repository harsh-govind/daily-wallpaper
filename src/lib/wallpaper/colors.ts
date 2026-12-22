import { DEFAULT_PALETTE_ID, PALETTES } from "@/constants/wallpaper/palettes";
import type { Palette } from "@/types/templates/render";
import type { PhotoPaletteTuning } from "@/types/wallpaper/backdrop";

function toRgb(hex: string) {
  const value = Number.parseInt(hex.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function toHex(rgb: number[]) {
  return `#${rgb.map((channel) => Math.round(channel).toString(16).padStart(2, "0")).join("")}`;
}

export function mixColors(from: string, to: string, amount: number) {
  const a = toRgb(from);
  const b = toRgb(to);
  return toHex(a.map((channel, index) => channel + (b[index] - channel) * amount));
}

export function relativeLuminance(hex: string) {
  const [r, g, b] = toRgb(hex).map((channel) => {
    const value = channel / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function readableTextOn(background: string, light: string, dark: string) {
  const luminance = relativeLuminance(background);
  const contrast = (text: string) => {
    const other = relativeLuminance(text);
    return (Math.max(luminance, other) + 0.05) / (Math.min(luminance, other) + 0.05);
  };
  return contrast(light) >= contrast(dark) ? light : dark;
}

export function ensureVisibleCells(palette: Palette, futureMix: number, emptyMix: number): Palette {
  const floor = (color: string, mix: number) => {
    const target = mixColors(palette.background, palette.text, mix);
    const gap = (value: string) => Math.abs(relativeLuminance(value) - relativeLuminance(palette.background));
    return gap(color) >= gap(target) ? color : target;
  };
  const empty = floor(palette.empty, emptyMix);

  return {
    ...palette,
    empty,
    future: floor(palette.future, futureMix),
    levels: [empty, palette.levels[1], palette.levels[2], palette.levels[3], palette.levels[4]],
  };
}

export function withAlpha(hex: string, alpha: number) {
  const [r, g, b] = toRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function photoPalette(palette: Palette, { mutedMix, emptyAlpha, futureAlpha }: PhotoPaletteTuning): Palette {
  const empty = withAlpha(palette.text, emptyAlpha);

  return {
    ...palette,
    empty,
    future: withAlpha(palette.text, futureAlpha),
    levels: [empty, palette.levels[1], palette.levels[2], palette.levels[3], palette.levels[4]],
    muted: mixColors(palette.text, palette.background, mutedMix),
  };
}

export function findPalettePreset(id: string) {
  return PALETTES.find((palette) => palette.id === id) ?? PALETTES[0];
}

export function buildPalette(
  presetId: string = DEFAULT_PALETTE_ID,
  overrides: { accent?: string; background?: string } = {},
): Palette {
  const preset = findPalettePreset(presetId);
  const accent = overrides.accent ?? preset.accent;
  const background = overrides.background ?? preset.background;
  const empty = overrides.background ? mixColors(background, preset.text, 0.12) : preset.empty;
  const future = overrides.background ? mixColors(background, preset.text, 0.05) : preset.future;
  const levels: Palette["levels"] =
    preset.levels && !overrides.accent && !overrides.background
      ? preset.levels
      : [
          empty,
          mixColors(empty, accent, 0.3),
          mixColors(empty, accent, 0.55),
          mixColors(empty, accent, 0.8),
          accent,
        ];

  return {
    background,
    empty,
    future,
    accent,
    levels,
    text: preset.text,
    muted: preset.muted,
  };
}
