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
  title: "Set up on desktop",
  platformLabel: "Your computer",
  platforms: [
    { value: "macos", label: "macOS" },
    { value: "windows", label: "Windows" },
  ],
  useStep: "1 · Pick this wallpaper",
  use: "Use on my desktop",
  using: "Switching…",
  inUse: "On your desktop",
  inUseNote: "Your desktop link serves this wallpaper now.",
  useFailed: "Couldn't switch. Try again.",
  installStep: "2 · Run this once",
  installHint: {
    macos: "Open Terminal, paste the command and press Return.",
    windows: "Open PowerShell (not as administrator), paste the command and press Enter.",
  },
  refreshNote: `Your desktop refreshes every ${DESKTOP_UPDATER.refreshEveryHours} hours and when you log in. Pick a different wallpaper here any time; you never need to run the command again.`,
  spacesNote: "On macOS, each Space keeps its own wallpaper. The updater sets the Space you're on, so turn on the same picture for all Spaces in System Settings if you use several.",
  uninstall: "Remove the updater",
  copy: "Copy",
  copied: "Copied",
  commandCopied: "Command copied",
  copyFailed: "Couldn't copy. Select the command and copy it by hand.",
  done: "Done",
} as const;
