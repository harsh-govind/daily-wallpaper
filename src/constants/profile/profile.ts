export const PROFILE_NAME_MAX_LENGTH = 60;

export const AUTO_OPTION = "auto";

export const PROFILE_ERRORS = {
  invalidBody: "Invalid request.",
  invalidName: `Use a name up to ${PROFILE_NAME_MAX_LENGTH} characters.`,
  invalidModel: "Unknown iPhone model.",
  invalidTimeZone: "Invalid time zone.",
} as const;

export const PROFILE_MESSAGES = {
  saved: "Saved",
  saveFailed: "Couldn't save. Try again.",
  deleteFailed: "Couldn't delete your account. Try again.",
  regenerateFailed: "Couldn't regenerate the link. Try again.",
  deleteTitle: "Delete your account?",
  deleteDescription:
    "This permanently deletes your profile and every saved wallpaper. Your iPhone link and every wallpaper link stop working, so the shortcut stops updating. This can't be undone.",
} as const;

export const EXPORT_FILE_NAME = "daily-wallpaper-export.json";

export const SETTINGS_SKELETON_SECTIONS = [190, 176, 246, 118, 118, 138] as const;
