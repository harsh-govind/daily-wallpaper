import type { PATTERN_STYLES } from "@/constants/templates/daily-pattern/pattern";

export type PatternStyle = (typeof PATTERN_STYLES)[number];

export type PatternTile = {
  column: number;
  row: number;
  roll: number;
  pick: number;
};
