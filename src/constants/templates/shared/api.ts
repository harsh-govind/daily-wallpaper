export const TEMPLATE_QUERY_KEYS = {
  timeZone: "tz",
  sample: "sample",
  debug: "debug",
  download: "download",
  size: "size",
  date: "date",
} as const;

export const SAMPLE_DATE_WINDOW_DAYS = 7;

export const SERVER_TIMING = {
  header: "Server-Timing",
  exposeHeader: "Access-Control-Expose-Headers",
  metric: "render",
} as const;

export const TEMPLATE_CACHE_CONTROL = "public, max-age=300, s-maxage=900";

export const THUMBNAIL_CACHE_CONTROL = "public, max-age=3600, s-maxage=86400";

export const TEMPLATE_ERRORS = {
  unknownTemplate: "Unknown template.",
  unsupportedModel: "Unsupported device.",
  missingField: (label: string) => `${label} is required.`,
  generationFailed: "Could not generate the wallpaper.",
  unknown: "Something went wrong.",
} as const;

export const THUMBNAIL_QUERY = {
  [TEMPLATE_QUERY_KEYS.sample]: "1",
  [TEMPLATE_QUERY_KEYS.size]: "thumb",
} as const;

/** Computer thumbnails use the largest content size so they read well when small. */
export const DESKTOP_THUMBNAIL_QUERY = { screen: "desktop", desktopSize: "100" } as const;
