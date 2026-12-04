export type WallpaperFontWeight = 400 | 600;

export type WallpaperFontStyle = "normal" | "italic";

export type WallpaperFont = {
  name: string;
  data: Buffer;
  weight: WallpaperFontWeight;
  style: WallpaperFontStyle;
};

export type WallpaperFontFile = {
  name: string;
  file: string;
  weight: WallpaperFontWeight;
  style: WallpaperFontStyle;
};
