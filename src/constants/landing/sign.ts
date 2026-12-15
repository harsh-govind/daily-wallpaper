import type { RibbonKeySteps } from "@/types/landing/sign";

export const DOTO_ADVANCE_EM = 0.6;

export const SIGN_MIN_COLUMNS = 14;

export const SIGN_NUMBER_LOCALE = "en-US";

export const SIGN_COPY = {
  day: (day: string) => `Day ${day}.`,
  left: (count: number, formatted: string) => `${formatted} ${count === 1 ? "dot" : "dots"} left.`,
} as const;

export const SIGN_DAY_CHECK_SLACK_MS = 1000;

export const DAYS_PER_WEEK = 7;

export const WEEK_START_DAY = 1;

export const DOT_GRID = {
  pitch: 10,
  radius: 3.6,
} as const;

export const RIBBON = {
  settleDelayMs: 480,
  readoutHalfWidthCh: 10,
} as const;

export const RIBBON_KEY_STEPS: RibbonKeySteps = {
  ArrowLeft: -DAYS_PER_WEEK,
  ArrowRight: DAYS_PER_WEEK,
  ArrowUp: -1,
  ArrowDown: 1,
};

export const RIBBON_DATE_LOCALE = "en-US";

export const RIBBON_DATE_PARTS = {
  weekdayShort: { weekday: "short", timeZone: "UTC" },
  weekdayLong: { weekday: "long", timeZone: "UTC" },
  monthShort: { month: "short", timeZone: "UTC" },
  monthLong: { month: "long", timeZone: "UTC" },
} as const satisfies Record<string, Intl.DateTimeFormatOptions>;

export const RIBBON_COPY = {
  label: (year: number, total: number, gone: number, today: string, day: number, left: number) =>
    `${year} as ${total} dots, one per day: ${gone} ${gone === 1 ? "day" : "days"} gone, today is ${today}, day ${day}, and ${left} to go.`,
  slider: (year: number) => `Read a day of ${year}`,
  readout: (weekday: string, date: number, month: string, day: number) => `${weekday} ${date} ${month} · day ${day}`,
  valueText: (date: string, day: number) => `${date}, day ${day}`,
} as const;

export const WEEK_MARK_COPY = {
  label: (weekday: string, position: number) =>
    `This week, Monday to Sunday: today is ${weekday}, day ${position} of ${DAYS_PER_WEEK}.`,
} as const;

export const LANDING_HEADER_COPY = {
  nav: "Main",
  templates: "Templates",
  guide: "Guide",
  github: "GitHub",
  githubAria: (stars: string | null) => (stars === null ? "GitHub repository" : `GitHub, ${stars} stars`),
  toDark: "Switch to dark mode",
  toLight: "Switch to light mode",
  signIn: "Sign in",
} as const;
