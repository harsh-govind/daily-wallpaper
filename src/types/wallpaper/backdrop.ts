import type { BACKDROP_STYLES } from "@/constants/wallpaper/backdrop";

export type BackdropStyle = (typeof BACKDROP_STYLES)[number];

export type Backdrop = {
  style: BackdropStyle;
  intensity: number;
  grain: boolean;
};

export type BackdropLayer = {
  key: string;
  backgroundImage: string;
};
