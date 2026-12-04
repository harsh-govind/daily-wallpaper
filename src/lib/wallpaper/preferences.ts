import { DEFAULT_MODEL_ID } from "@/constants/devices/iphone";
import { GITHUB_WALLPAPER_STORAGE_KEY } from "@/constants/templates/github/storage";
import { DEFAULT_THEME_ID } from "@/constants/wallpaper/themes";
import { detectIphoneModel, findIphoneModel } from "@/lib/devices/iphone";
import { findTheme, parseWidgetPlacement } from "@/lib/wallpaper/options";
import type { GithubWallpaperPreferences } from "@/types/templates/github/wallpaper";

function readStoredPreferences(): Partial<GithubWallpaperPreferences> | null {
  try {
    return JSON.parse(localStorage.getItem(GITHUB_WALLPAPER_STORAGE_KEY) ?? "null");
  } catch {
    return null;
  }
}

export function readPreferences(): GithubWallpaperPreferences {
  const stored = readStoredPreferences();

  return {
    username: stored?.username ?? "",
    modelId:
      findIphoneModel(stored?.modelId)?.id ?? detectIphoneModel()?.id ?? DEFAULT_MODEL_ID,
    themeId: stored?.themeId ? findTheme(stored.themeId).id : DEFAULT_THEME_ID,
    widgets: parseWidgetPlacement(stored?.widgets),
  };
}

export function savePreferences(preferences: GithubWallpaperPreferences) {
  localStorage.setItem(GITHUB_WALLPAPER_STORAGE_KEY, JSON.stringify(preferences));
}
