import type { DeviceKind } from "@/types/devices/device";

export const SAVED_NAME_MAX_LENGTH = 60;

export const MAX_SAVED_WALLPAPERS = 50;

export const MAX_OPTIONS_BYTES = 8000;

export const ACTIVE_WALLPAPER_FIELD = {
  iphone: "activeWallpaperId",
  desktop: "activeDesktopWallpaperId",
} as const satisfies Record<DeviceKind, string>;

export const DEVICE_KINDS = ["iphone", "desktop"] as const satisfies readonly DeviceKind[];

export const DEVICE_FALLBACK_SCAN = 50;

export const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const COPY_SUFFIX = " (copy)";

export const FETCH_LOG_RETAINED = 50;

export const FETCH_LOG_SHOWN = 10;

export const SAVED_IMAGE_CACHE_CONTROL = "no-store";

export const SAVED_ERRORS = {
  unauthorized: "Sign in to save wallpapers.",
  notFound: "Wallpaper not found.",
  invalidBody: "Invalid request.",
  invalidName: `Give it a name up to ${SAVED_NAME_MAX_LENGTH} characters.`,
  unknownTemplate: "Unknown template.",
  invalidTimeZone: "Invalid time zone.",
  tooMany: `You can save up to ${MAX_SAVED_WALLPAPERS} wallpapers. Delete one to make room.`,
  optionsTooLarge: "These settings are too large to save.",
} as const;

export const DEVICE_ERRORS = {
  notFound: "No saved wallpaper for this link.",
} as const;

export const SAVE_MESSAGES = {
  failed: "Couldn't save. Try again.",
  deleteFailed: "Couldn't delete. Try again.",
  regenerateTitle: "Replace this image link?",
  regenerateDescription:
    "The old link stops working right away. Devices set up with the wizard keep updating.",
  actionFailed: "Something went wrong. Try again.",
  deleteTitle: (name: string) => `Delete “${name}”?`,
  deleteDescription:
    "This can't be undone. If it's on one of your devices, that device switches to your most recently updated wallpaper.",
} as const;

export const WALLPAPER_TOASTS = {
  linkCopied: "Image link copied",
  renamed: "Renamed",
  duplicated: "Duplicated",
  deleted: "Wallpaper deleted",
  linkRegenerated: "New link ready",
  linkRegeneratedDescription: "Copy it again wherever you used the old one.",
  activated: (name: string) => `${name} is set for your iPhone`,
  activatedDescription: "It shows up the next time your iPhone updates.",
  activatedDesktop: (name: string) => `${name} is set for your computer`,
  activatedDesktopDescription: "It shows up the next time your computer updates.",
} as const;

export const RENDER_CACHE = {
  ttlMs: 15 * 60 * 1000,
  maxBytes: 48 * 1024 * 1024,
} as const;

export const LIBRARY_SKELETON_CARDS = 5;
