import type { ShareFontFile } from "@/types/share/card";

export const SHARE_FONT_DIRECTORY = "src/assets/fonts";

export const SHARE_DOTO_FONT: ShareFontFile = {
  name: "Doto",
  file: "doto-latin-700-round.ttf",
  weight: 700,
  style: "normal",
};

export const SHARE_CARD = {
  paddingX: 72,
  paddingY: 64,
  gap: 64,
  phoneHeight: 520,
  bezel: 10,
  edge: 2,
  screenRadius: 34,
  signalDot: 14,
  brandSize: 28,
  domainSize: 30,
  statMaxPx: 120,
  detailRatio: 0.62,
  statGap: 20,
  minColumns: 8,
} as const;

export const SHARE_CARD_TIME_ZONE = "UTC";

export const SHARE_CARD_CACHE_CONTROL = "public, max-age=3600, s-maxage=3600";

export const SHARE_CARD_UNCACHED = "no-store";

export const SHARE_CARD_RATE_BUCKET = "share";

export const SHARE_CARD_ALT = "A Daily Wallpaper share card";
