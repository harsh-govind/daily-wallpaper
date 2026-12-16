export const HERO_DATE_LOCALE = "en-GB";

export const HERO_DATE_FORMAT: Intl.DateTimeFormatOptions = {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
};

export const DEVICE_FRAME = {
  bezelPt: 11,
  edgePx: 1,
  defaultScreenRadiusPt: 47,
} as const;

export const SCREEN_CORNER_RADIUS_PT: Record<string, number> = {
  "375x667": 0,
  "375x812": 40,
  "414x896": 41,
  "390x844": 47,
  "428x926": 53,
  "393x852": 55,
  "430x932": 55,
  "402x874": 62,
  "420x912": 62,
  "440x956": 62,
};

export const TIME_ZONE_COOKIE_MAX_AGE_SECONDS = 31_536_000;
