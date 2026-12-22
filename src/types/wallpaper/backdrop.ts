import type { BACKDROP_STYLES } from "@/constants/wallpaper/backdrop";
import type { Rect } from "@/types/wallpaper/layout";
import type { PatternStyle } from "@/types/templates/pattern";

export type BackdropStyle = (typeof BACKDROP_STYLES)[number];

export type Backdrop = {
  style: BackdropStyle;
  intensity: number;
  grain: boolean;
  pattern: PatternStyle;
  photoFade: number;
};

export type PhotoPaletteTuning = {
  mutedMix: number;
  emptyAlpha: number;
  futureAlpha: number;
};

export type PhotoCompositionInput = {
  photo: Buffer;
  overlay: Buffer;
  width: number;
  height: number;
  focusX: number;
  focusY: number;
  panel: Rect | null;
  panelRadius: number;
  panelBlur: number;
};

export type BackdropLayer = {
  key: string;
  backgroundImage: string;
};
