import type { CSSProperties } from "react";

export type LandingTheme = "dark" | "light";

export type LandingCssVars = CSSProperties & Record<`--${string}`, string>;

export type Rgb = {
  r: number;
  g: number;
  b: number;
};

export type OklchColor = {
  l: number;
  c: number;
  h: number;
};

export type HueBand = readonly [number, number];

export type ThemePalette = {
  bg: string;
  surface: string;
  line: string;
  ink: string;
  ink2: string;
  ink3: string;
  dotPast: string;
  dotOff: string;
};
