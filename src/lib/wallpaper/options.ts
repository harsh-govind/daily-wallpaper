import { THEMES } from "@/constants/wallpaper/themes";
import { DEFAULT_WIDGET_PLACEMENT } from "@/constants/wallpaper/widgets";
import type { WidgetPlacement } from "@/types/wallpaper/layout";
import type { WallpaperTheme } from "@/types/wallpaper/theme";

export function findTheme(id: string | null | undefined): WallpaperTheme {
  return THEMES.find((theme) => theme.id === id) ?? THEMES[0];
}

export function isWidgetPlacement(value: unknown): value is WidgetPlacement {
  return value === "top" || value === "none" || value === "bottom";
}

export function parseWidgetPlacement(value: string | null | undefined): WidgetPlacement {
  return isWidgetPlacement(value) ? value : DEFAULT_WIDGET_PLACEMENT;
}
