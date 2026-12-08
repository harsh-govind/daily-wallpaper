import type { FieldOption } from "@/types/templates/definition";

export const PATTERN_STYLES = [
  "truchet",
  "maze",
  "dots",
  "triangles",
  "petals",
  "weave",
  "rings",
  "crosses",
  "squares",
  "moons",
] as const;

export const PATTERN_STYLE_OPTIONS: FieldOption[] = [
  { value: "truchet", label: "Arcs" },
  { value: "maze", label: "Maze" },
  { value: "dots", label: "Dots" },
  { value: "triangles", label: "Folds" },
  { value: "petals", label: "Petals" },
  { value: "weave", label: "Weave" },
  { value: "rings", label: "Rings" },
  { value: "crosses", label: "Crosses" },
  { value: "squares", label: "Nested squares" },
  { value: "moons", label: "Half moons" },
];

export const PATTERN_STROKE_RATIO = {
  truchet: 0.16,
  maze: 0.14,
  rings: 0.07,
} as const;

export const PATTERN_DOT_RADIUS = {
  min: 0.08,
  max: 0.46,
} as const;

export const PATTERN_WEAVE = {
  stripes: 3,
  stripeRatio: 0.2,
} as const;

export const PATTERN_RINGS = {
  maxRings: 3,
  outerRatio: 0.42,
  stepRatio: 0.13,
} as const;

export const PATTERN_CROSS = {
  armRatio: 0.24,
  spanRatio: 0.72,
} as const;

export const PATTERN_SQUARES = {
  layers: 3,
  insetRatio: 0.16,
  driftRatio: 0.06,
} as const;
