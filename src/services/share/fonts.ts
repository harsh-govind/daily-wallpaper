import { readFile } from "node:fs/promises";
import path from "node:path";

import { SHARE_DOTO_FONT, SHARE_FONT_DIRECTORY } from "@/constants/share/card";
import { loadWallpaperFonts } from "@/services/templates/shared/fonts";
import type { ShareFont } from "@/types/share/card";

let dotoPromise: Promise<Buffer> | null = null;

function loadDoto() {
  dotoPromise ??= readFile(path.join(process.cwd(), SHARE_FONT_DIRECTORY, SHARE_DOTO_FONT.file)).catch((error) => {
    dotoPromise = null;
    throw error;
  });

  return dotoPromise;
}

export async function loadShareFonts(): Promise<ShareFont[]> {
  const [wallpaperFonts, doto] = await Promise.all([loadWallpaperFonts(), loadDoto()]);
  return [
    ...wallpaperFonts,
    { name: SHARE_DOTO_FONT.name, weight: SHARE_DOTO_FONT.weight, style: SHARE_DOTO_FONT.style, data: doto },
  ];
}
