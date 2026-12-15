import { COUNTDOWN_TEMPLATE } from "@/constants/templates/countdown/definition";
import { GITHUB_TEMPLATE } from "@/constants/templates/github/definition";
import { LIFE_CALENDAR_TEMPLATE } from "@/constants/templates/life-calendar/definition";
import type { IntentKind } from "@/types/landing/intent";

export const INTENT_SLUGS = {
  birthday: LIFE_CALENDAR_TEMPLATE.slug,
  github: GITHUB_TEMPLATE.slug,
  countdown: COUNTDOWN_TEMPLATE.slug,
} as const;

export const INTENT_LABELS: Record<IntentKind, string> = {
  birthday: "I was born on",
  github: "My GitHub is",
  countdown: "Counting down to",
  none: "I was born on",
};

export const INTENT_ECHOES: Record<IntentKind, string> = {
  birthday: `Reading this as a birthday: ${LIFE_CALENDAR_TEMPLATE.name}, one dot per week`,
  github: `Reading this as a GitHub username: ${GITHUB_TEMPLATE.name}, one dot per day`,
  countdown: `Reading this as a date to count down to: ${COUNTDOWN_TEMPLATE.name}, one dot per day`,
  none: "Try a birthday, a GitHub @username or a date to count down to",
};

export const INTENT_LIFE_UNIT = "weeks";

export const INTENT_LIMITS = {
  maxAgeYears: 120,
  maxCountdownYears: 50,
  twoDigitYearBase: 2000,
  twoDigitYearWindow: 10,
  yearsPerCentury: 100,
  minMonthPrefix: 3,
} as const;

export const INTENT_EXAMPLES = ["1998-03-14", "@octocat", "2027-01-01"] as const;

export const MONTH_NAMES = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
] as const;

export const GITHUB_HANDLE_PATTERN = /^@([^\s/@]+)$/;

export const GITHUB_PROFILE_URL_PATTERN = /^(?:https?:\/\/)?(?:www\.)?github\.com\/([^\s/?#]+)\/?(?:[?#].*)?$/i;

export const ISO_LIKE_DATE_PATTERN = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/;

export const NUMERIC_DATE_PATTERN = /^(\d{1,2})[-/.\s](\d{1,2})[-/.\s](\d{2}|\d{4})$/;

export const ORDINAL_SUFFIX_PATTERN = /^(\d{1,2})(?:st|nd|rd|th)$/i;

export const ALPHA_TOKEN_PATTERN = /^[a-z]+$/;

export const DIGITS_PATTERN = /^\d+$/;

export const DATE_TOKEN_SPLIT_PATTERN = /[\s,./-]+/;

export const DATE_ORDER_PROBE_UTC = Date.UTC(2006, 10, 22);
