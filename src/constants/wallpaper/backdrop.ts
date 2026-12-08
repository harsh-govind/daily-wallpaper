import type { FieldOption } from "@/types/templates/definition";

export const BACKDROP_STYLES = ["solid", "gradient", "glow", "aurora", "horizon", "vignette", "pattern"] as const;

export const BACKDROP_OPTIONS: FieldOption[] = [
  { value: "solid", label: "Solid" },
  { value: "gradient", label: "Gradient" },
  { value: "glow", label: "Glow" },
  { value: "aurora", label: "Aurora" },
  { value: "horizon", label: "Horizon" },
  { value: "vignette", label: "Vignette" },
  { value: "pattern", label: "Pattern" },
];

export const BACKDROP_DEFAULT_INTENSITY = 50;

export const BACKDROP_TUNING = {
  gradientMix: 0.45,
  glowAlpha: 0.55,
  glowRadius: 0.75,
  auroraAlpha: 0.5,
  horizonMix: 0.6,
  vignetteAlpha: 0.75,
  vignetteLift: 0.08,
} as const;

export const GRAIN = {
  baseFrequency: 0.85,
  octaves: 3,
  opacity: 0.13,
} as const;

export const BACKDROP_PATTERN = {
  columns: 8,
  seed: "backdrop",
  minOpacity: 0.08,
  maxOpacity: 0.5,
} as const;

export const CONTENT_PANEL_PT = {
  marginX: 14,
  marginY: 6,
  paddingX: 10,
  paddingY: 22,
  radius: 32,
  blur: 28,
  border: 1,
} as const;

export const CONTENT_PANEL_ALPHA = {
  tint: 0.45,
  border: 0.1,
} as const;
