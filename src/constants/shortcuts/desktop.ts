export const DESKTOP_PLATFORMS = ["macos", "windows"] as const;

export const DESKTOP_UPDATER = {
  name: "Daily Wallpaper",
  macLabel: "xyz.dailywallpaper.desktop",
  macFolder: "Library/Application Support/Daily Wallpaper",
  windowsFolder: "DailyWallpaper",
  windowsTask: "Daily Wallpaper",
  refreshHours: [0, 6, 12, 18],
  refreshMinute: 5,
  refreshEveryHours: 6,
} as const;

export const DESKTOP_SCRIPT_HEADERS = {
  "Content-Type": "text/plain; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex",
} as const;

export const DESKTOP_INSTALL_ERRORS = {
  unknownPlatform: "Unknown platform.",
  unknownLink: "This desktop link no longer exists. Copy a fresh command from Daily Wallpaper.",
} as const;
