import type { BACKDROP_STYLES } from "@/constants/wallpaper/backdrop";
import type { PatternStyle } from "@/types/templates/pattern";

export type BackdropStyle = (typeof BACKDROP_STYLES)[number];

export type Backdrop = {
  style: BackdropStyle;
  intensity: number;
  grain: boolean;
  pattern: PatternStyle;
};

export type BackdropLayer = {
  key: string;
  backgroundImage: string;
};
