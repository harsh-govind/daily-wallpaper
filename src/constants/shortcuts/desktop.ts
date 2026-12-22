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

export const DESKTOP_SETUP = {
  title: "Set up your computer",
  platformLabel: "Your computer",
  platforms: [
    { value: "macos", label: "macOS" },
    { value: "windows", label: "Windows" },
  ],
  useStep: "Use this wallpaper",
  use: "Use on computer",
  using: "Switching…",
  inUse: "This wallpaper is selected",
  inUseNote: "Your computer shows it the next time it updates.",
  useFailed: "Couldn't switch. Try again.",
  installStep: "Run this command once",
  installHint: {
    macos: "Open Terminal, paste the command and press Return.",
    windows: "Open PowerShell (not as administrator), paste the command and press Enter.",
  },
  refreshNote: `Your wallpaper then updates when you log in and every ${DESKTOP_UPDATER.refreshEveryHours} hours. You can switch wallpapers any time without running it again.`,
  spacesNote: "Using several Spaces? Turn on the same picture for all Spaces in System Settings, because each Space keeps its own wallpaper.",
  uninstall: "Stop updating this computer",
  copy: "Copy command",
  copied: "Copied",
  copyFailed: "Couldn't copy. Select the command and copy it by hand.",
  done: "Done",
} as const;
