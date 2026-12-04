export type WallpaperFontWeight = 400 | 600;

export type WallpaperFont = {
  name: string;
  data: Buffer;
  weight: WallpaperFontWeight;
};
