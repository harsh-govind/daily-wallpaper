export const PATTERN_STYLES = ["truchet", "maze", "dots", "triangles"] as const;

export const PATTERN_STROKE_RATIO = {
  truchet: 0.16,
  maze: 0.14,
} as const;

export const PATTERN_DOT_RADIUS = {
  min: 0.08,
  max: 0.46,
} as const;
