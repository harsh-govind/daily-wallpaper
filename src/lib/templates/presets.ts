import { COMMON_FIELD_KEYS } from "@/constants/templates/shared/common-fields";
import { PRESET_SWATCH_DOTS } from "@/constants/templates/presets";
import { buildPalette, mixColors, withAlpha } from "@/lib/wallpaper/colors";
import type { OptionValues, TemplateField } from "@/types/templates/definition";
import type { PresetSwatch, StylePreset } from "@/types/templates/preset";

export function presetValuesFor(preset: StylePreset, fields: TemplateField[]): OptionValues {
  const keys = new Set(fields.map((field) => field.key));
  return Object.fromEntries(Object.entries(preset.values).filter(([key]) => keys.has(key)));
}

export function isPresetActive(preset: StylePreset, fields: TemplateField[], values: OptionValues) {
  const applicable = Object.entries(presetValuesFor(preset, fields));
  return applicable.length > 0 && applicable.every(([key, value]) => String(values[key]) === String(value));
}

function backdropLayer(style: string, accent: string, background: string, text: string, second: string) {
  switch (style) {
    case "gradient":
      return `linear-gradient(160deg, ${mixColors(background, accent, 0.4)}, ${background} 75%)`;
    case "glow":
      return `radial-gradient(circle at 50% 45%, ${withAlpha(accent, 0.55)}, transparent 65%)`;
    case "aurora":
      return `radial-gradient(circle at 20% 15%, ${withAlpha(accent, 0.5)}, transparent 55%), radial-gradient(circle at 85% 35%, ${withAlpha(second, 0.45)}, transparent 50%)`;
    case "horizon":
      return `linear-gradient(to top, ${withAlpha(accent, 0.6)}, transparent 65%)`;
    case "vignette":
      return `radial-gradient(circle at 50% 45%, ${mixColors(background, text, 0.14)}, ${background} 75%)`;
    case "pattern":
      return `repeating-linear-gradient(45deg, ${withAlpha(accent, 0.22)} 0 2px, transparent 2px 9px)`;
    default:
      return null;
  }
}

export function presetSwatch(preset: StylePreset): PresetSwatch {
  const palette = buildPalette(String(preset.values[COMMON_FIELD_KEYS.palette] ?? ""));
  const style = String(preset.values[COMMON_FIELD_KEYS.backdrop] ?? "solid");
  const shape = String(preset.values[COMMON_FIELD_KEYS.shape] ?? "circle");
  const layer = backdropLayer(style, palette.accent, palette.background, palette.text, palette.levels[2]);

  return {
    background: layer ? `${layer}, ${palette.background}` : palette.background,
    dots: palette.levels.slice(-PRESET_SWATCH_DOTS),
    radius: shape === "rounded" ? "30%" : shape === "square" || shape === "diamond" ? "1px" : "9999px",
    ring: shape === "ring",
    diamond: shape === "diamond",
  };
}
