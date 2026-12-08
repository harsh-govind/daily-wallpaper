export const TEMPLATE_STORAGE_PREFIX = "wallpaper-garden:template:";

export const PREVIEW_DEBOUNCE_MS = 450;

export const COPY_FEEDBACK_MS = 1800;

export const STUDIO_MESSAGES = {
  generationFailed: "Couldn't render this wallpaper. Try again.",
  unknown: "Something went wrong.",
  copyFailed: "Couldn't copy the link. Try again.",
} as const;

export const STUDIO_COLUMN_MIN_WIDTH = 320;

export const STUDIO_MAX_COLUMNS = 3;

export const STUDIO_SKELETON_TILES = [220, 180, 260, 200] as const;
