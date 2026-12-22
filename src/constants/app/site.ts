export const APP_NAME = "Daily Wallpaper";

export const APP_TAGLINE = "Lock screen wallpapers that update themselves.";

export const APP_DESCRIPTION =
  "Free iPhone lock screen and desktop wallpapers that update themselves: life calendar, year progress, countdowns, moon phases, GitHub streaks and more, refreshed daily on your iPhone, Mac or PC.";

/** The homepage title, written for search: what it is, for which phone, and that it's free. */
export const HOME_TITLE = `${APP_NAME}: Free iPhone Lock Screen Wallpapers That Update Daily`;

export const SITE_DOMAIN = "dailywallpaper.xyz";

export const SITE_URL = `https://${SITE_DOMAIN}`;

export const SITE_URL_FALLBACK = SITE_URL;

export const BRAND_COLORS = {
  background: "#0a0a0a",
  foreground: "#fafafa",
  muted: "#a1a1a1",
  dim: "#2a2a2a",
  accent: "#f97316",
  paper: "#f2f1ec",
  ink: "#0b0b0b",
  signal: "#d90a00",
} as const;

export const TEMPLATES_DESCRIPTION =
  "26 free iPhone lock screen and desktop wallpapers that redraw every day: life calendar, year in dots, countdown, moon phases, GitHub contributions, weather and more.";

export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;

export const APPLE_ICON_SIZE = { width: 180, height: 180 } as const;

export const BRAND_MARK_GRID = { columns: 4, rows: 4, filled: 10 } as const;

export const PAGE_TITLES = {
  templates: "Lock Screen Wallpaper Templates for iPhone",
  wallpapers: "My wallpapers",
  editWallpaper: "Edit wallpaper",
  settings: "Settings",
  notFound: "Page not found",
} as const;

export const CANONICAL_REDIRECTS = [
  {
    source: "/:path*",
    has: [{ type: "host" as const, value: `www.${SITE_DOMAIN}` }],
    destination: `${SITE_URL}/:path*`,
    permanent: true,
  },
  {
    source: "/:path*",
    has: [
      { type: "host" as const, value: SITE_DOMAIN },
      { type: "header" as const, key: "x-forwarded-proto", value: "http" },
    ],
    destination: `${SITE_URL}/:path*`,
    permanent: true,
  },
];
