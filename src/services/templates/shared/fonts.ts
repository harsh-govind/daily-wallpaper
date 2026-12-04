import { readFile } from "node:fs/promises";
import path from "node:path";

import { WALLPAPER_FONT_FILES } from "@/constants/wallpaper/fonts";
import type { WallpaperFont } from "@/types/wallpaper/font";

let fontsPromise: Promise<WallpaperFont[]> | null = null;

export function loadWallpaperFonts() {
  fontsPromise ??= Promise.all(
    WALLPAPER_FONT_FILES.map(async (font) => ({
      name: font.name,
      weight: font.weight,
      style: font.style,
      data: await readFile(path.join(process.cwd(), "src/assets/fonts", font.file)),
    })),
  ).catch((error) => {
    fontsPromise = null;
    throw error;
  });

  return fontsPromise;
}
