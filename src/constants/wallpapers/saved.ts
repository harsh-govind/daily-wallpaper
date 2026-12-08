export const SAVED_NAME_MAX_LENGTH = 60;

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
} as const;

export const SAVE_MESSAGES = {
  failed: "Couldn't save. Try again.",
  deleteFailed: "Couldn't delete. Try again.",
  deleteTitle: (name: string) => `Delete “${name}”?`,
  deleteDescription: "Its link will stop working and any Shortcut using it will fail to update.",
} as const;

export const LINK_NOTES = {
  saved: "This link always serves your latest saved version. Every fetch shows up in My wallpapers.",
  unsavedChanges: "Unsaved changes. The link keeps serving the last saved version until you save.",
  unsaved: "Save to get a permanent link that tracks when it was last fetched.",
} as const;
