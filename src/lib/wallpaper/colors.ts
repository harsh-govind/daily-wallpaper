import { DEFAULT_PALETTE_ID, PALETTES } from "@/constants/wallpaper/palettes";
import type { Palette } from "@/types/templates/render";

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

export function withAlpha(hex: string, alpha: number) {
  const [r, g, b] = toRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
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
