import { INTENT_LIFE_UNIT } from "@/constants/landing/intent";
import { COUNTDOWN_TEMPLATE } from "@/constants/templates/countdown/definition";
import { GITHUB_TEMPLATE } from "@/constants/templates/github/definition";
import { LIFE_CALENDAR_TEMPLATE, LIFE_FIELD_KEYS } from "@/constants/templates/life-calendar/definition";
import type { IntentKind } from "@/types/landing/intent";
import type { HeroIntent } from "@/types/landing/hero";

export const HERO_SAMPLE_BIRTH_DATE = "1996-05-14";

export const HERO_SAMPLE_INTENT: HeroIntent = {
  kind: "birthday",
  slug: LIFE_CALENDAR_TEMPLATE.slug,
  params: {
    [LIFE_FIELD_KEYS.birthDate]: HERO_SAMPLE_BIRTH_DATE,
    [LIFE_FIELD_KEYS.unit]: INTENT_LIFE_UNIT,
  },
  personal: false,
};

export const HERO_SAMPLE_PRIVATE_KEYS: readonly string[] = [LIFE_FIELD_KEYS.birthDate];

export const HERO_RENDER_TIMING_MS = {
  debounce: 300,
  fullIdle: 800,
} as const;

export const HERO_COPY = {
  title: "Your iPhone lock screen, redrawn every morning.",
  body: (templateCount: number) =>
    `${templateCount} live templates, from your life in weeks to your GitHub graph. One iOS Shortcut sets today’s image at 06:00. Free, MIT, no app.`,
  ctaNote: "Downloading needs no account. A link that refreshes every day needs Google sign-in.",
  linkCopied: "Link copied. Open it in your browser to finish setup.",
  customize: "Customize",
  sampleEcho: `Showing a sample birthday: ${LIFE_CALENDAR_TEMPLATE.name}, one dot per week`,
  change: "change",
  submitHint: "press Enter to draw it",
  examplesLabel: "Try",
  datePicker: "Pick a date",
  placeholder: "14 May 1996",
  separator: " \u00b7 ",
  dot: "\u00b7",
  paletteLabel: "Wallpaper palette",
  phoneLabel: (template: string, device: string) => `${template} wallpaper on ${device}, with a live lock screen clock`,
  sample: (date: string) => `sample: ${date}, enter yours`,
  yours: (value: string) => `yours: ${value}`,
  sized: (device: string, width: number, height: number) => `Sized for your ${device}, ${width}×${height} pt`,
  trueSize: (device: string, width: number, height: number) =>
    `Drawn at true size for ${device}, ${width}×${height} pt`,
} as const;

export const HERO_TEMPLATE_NAMES: Record<HeroIntent["kind"], string> = {
  birthday: LIFE_CALENDAR_TEMPLATE.name,
  github: GITHUB_TEMPLATE.name,
  countdown: COUNTDOWN_TEMPLATE.name,
};

export const HERO_BUTTON_CLASSES = {
  primary:
    "inline-flex h-11 items-center gap-2.5 rounded-full bg-lp-ink px-5 text-[15px] font-medium text-lp-bg transition-[transform,background-color] duration-120 ease-lp-out active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lp-focus pointer-fine:hover:bg-lp-ink/85",
  secondary:
    "inline-flex h-11 items-center rounded-full border border-lp-line px-5 text-[15px] font-medium text-lp-ink transition-[transform,border-color] duration-120 ease-lp-out active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lp-focus pointer-fine:hover:border-lp-ink-3",
  label: "[text-box:trim-both_cap_alphabetic]",
} as const;

export const HERO_NEEDS: Record<HeroIntent["kind"], string> = {
  birthday: "needs: birthday",
  github: "needs: GitHub username",
  countdown: "needs: a date",
};

export const HERO_SHARE_LABELS: Record<HeroIntent["kind"], string> = {
  birthday: "Share my week →",
  github: "Share my graph →",
  countdown: "Share my countdown →",
};

export const HERO_SIGN = {
  week: (week: string) => `Week ${week}.`,
  weeksLeft: (left: string) => `${left} to go.`,
  countdownDate: (date: string) => `${date}.`,
  daysLeft: (days: number, formatted: string) => `${formatted} ${days === 1 ? "day" : "days"} left.`,
  handle: (username: string) => `@${username}.`,
  graphFallback: "Your graph.",
  graphYear: (year: number) => `${year} in dots.`,
  maxHandleLength: 11,
} as const;

export const HERO_SUBMIT_KINDS: readonly IntentKind[] = ["github"];

export const HERO_NUMBER_LOCALE = "en-US";

export const HERO_DATE_LOCALE = "en-GB";

export const HERO_DATE_FORMAT: Intl.DateTimeFormatOptions = {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
};

export const HERO_PALETTES_WITHOUT_PICK: readonly string[] = ["mono", "paper"];

export const HERO_IMAGE_SIZES = "(max-width: 767px) 78vw, 402px";

export const REQUEST_LINE = {
  method: "GET",
  arrow: "→",
  separator: " · ",
  rendering: "Rendering…",
  copy: "Copy request URL",
  copied: "Copied",
  dimensions: (width: number, height: number) => `${width}×${height}`,
  duration: (ms: number) => `${Math.round(ms)} ms`,
  failed: "Could not draw this one",
} as const;

export const REQUEST_LINE_COPIED_MS = 1600;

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

export const PALETTE_KEY_STEPS: Record<string, number> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
};

export const LANDING_ROOT_SELECTOR = "[data-landing]";

export const IPHONE_USER_AGENT_PATTERN = /iPhone/;

export const QUERY_READABLE_ESCAPES: readonly (readonly [string, string])[] = [
  ["%2F", "/"],
  ["%3A", ":"],
  ["%2C", ","],
  ["%40", "@"],
];
