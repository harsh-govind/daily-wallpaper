import type { DeviceKind } from "@/types/devices/device";

export const SAVED_NAME_MAX_LENGTH = 60;

export const MAX_SAVED_WALLPAPERS = 50;

export const MAX_OPTIONS_BYTES = 8000;

export const ACTIVE_WALLPAPER_FIELD = {
  iphone: "activeWallpaperId",
  desktop: "activeDesktopWallpaperId",
} as const satisfies Record<DeviceKind, string>;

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
  regenerateTitle: "Regenerate link?",
  regenerateDescription:
    "This wallpaper's own link stops working immediately. Your personal iPhone link keeps working.",
  actionFailed: "Something went wrong. Try again.",
  deleteTitle: (name: string) => `Delete “${name}”?`,
  deleteDescription:
    "Its link stops working. If it's on your iPhone, your personal link switches to your most recently updated wallpaper.",
} as const;

export const WALLPAPER_TOASTS = {
  linkCopied: "Link copied",
  renamed: "Renamed",
  duplicated: "Duplicated",
  deleted: "Wallpaper deleted",
  linkRegenerated: "New link ready",
  linkRegeneratedDescription: "Copy it again wherever you used the old one.",
  activated: (name: string) => `${name} is on your iPhone`,
  activatedDescription: "It shows up the next time the shortcut runs.",
  activatedDesktop: (name: string) => `${name} is on your desktop`,
  activatedDesktopDescription: "It shows up the next time your computer updates its wallpaper.",
} as const;

export const LINK_NOTES = {
  signedOut: "Sign in with Google to save this wallpaper and get a link that refreshes your lock screen every day.",
  saved: "Set up on iPhone puts this wallpaper on your personal link. Copy URL gives you this wallpaper's own link. Every fetch shows up in My wallpapers.",
  unsavedChanges: "Both buttons save your changes first, so your iPhone always matches the preview.",
  unsaved: "Set up on iPhone saves this wallpaper first. Copy URL saves it and copies its own link.",
} as const;

export const RENDER_CACHE = {
  ttlMs: 15 * 60 * 1000,
  maxEntries: 200,
} as const;

export const LIBRARY_SKELETON_CARDS = 4;
