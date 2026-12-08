export const SAVED_NAME_MAX_LENGTH = 60;

export const MAX_SAVED_WALLPAPERS = 50;

export const MAX_OPTIONS_BYTES = 8000;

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

export const SAVE_MESSAGES = {
  failed: "Couldn't save. Try again.",
  deleteFailed: "Couldn't delete. Try again.",
  regenerateTitle: "Regenerate link?",
  regenerateDescription:
    "The current link stops working immediately. Paste the new link into your Shortcut to keep it updating.",
  actionFailed: "Something went wrong. Try again.",
  deleteTitle: (name: string) => `Delete “${name}”?`,
  deleteDescription: "Its link will stop working and any Shortcut using it will fail to update.",
} as const;

export const WALLPAPER_TOASTS = {
  linkCopied: "Link copied",
  renamed: "Renamed",
  duplicated: "Duplicated",
  deleted: "Wallpaper deleted",
  linkRegenerated: "New link ready",
  linkRegeneratedDescription: "Copy it again and paste it into your Shortcut.",
} as const;

export const LINK_NOTES = {
  signedOut: "Sign in with Google to save this wallpaper and get a link that refreshes your lock screen every day.",
  saved: "This link always serves your latest saved version. Every fetch shows up in My wallpapers.",
  unsavedChanges: "Copy URL saves your changes first, so the link always matches the preview.",
  unsaved: "Copy URL saves this wallpaper and copies its permanent link.",
} as const;

export const RENDER_CACHE = {
  ttlMs: 15 * 60 * 1000,
  maxEntries: 200,
} as const;

export const LIBRARY_SKELETON_CARDS = 4;
