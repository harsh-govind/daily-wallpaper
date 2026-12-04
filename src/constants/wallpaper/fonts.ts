import type { WallpaperFontFile } from "@/types/wallpaper/font";

export const SANS_FAMILY = "Inter";

export const SERIF_FAMILY = "Lora";

export const WALLPAPER_FONT_FILES: WallpaperFontFile[] = [
  { name: SANS_FAMILY, file: "inter-latin-400.ttf", weight: 400, style: "normal" },
  { name: SANS_FAMILY, file: "inter-latin-600.ttf", weight: 600, style: "normal" },
  { name: SERIF_FAMILY, file: "lora-latin-400-normal.ttf", weight: 400, style: "normal" },
  { name: SERIF_FAMILY, file: "lora-latin-400-italic.ttf", weight: 400, style: "italic" },
];
