import {
  ALPHA_TOKEN_PATTERN,
  DATE_ORDER_PROBE_UTC,
  DATE_TOKEN_SPLIT_PATTERN,
  DIGITS_PATTERN,
  GITHUB_HANDLE_PATTERN,
  GITHUB_PROFILE_URL_PATTERN,
  INTENT_ECHOES,
  INTENT_LABELS,
  INTENT_LIFE_UNIT,
  INTENT_LIMITS,
  INTENT_SLUGS,
  ISO_LIKE_DATE_PATTERN,
  MONTH_NAMES,
  NUMERIC_DATE_PATTERN,
  ORDINAL_SUFFIX_PATTERN,
} from "@/constants/landing/intent";
import { COUNTDOWN_FIELD_KEYS } from "@/constants/templates/countdown/definition";
import { GITHUB_USERNAME_PATTERN } from "@/constants/templates/github/api";
import { GITHUB_FIELD_KEYS } from "@/constants/templates/github/definition";
import { LIFE_FIELD_KEYS } from "@/constants/templates/life-calendar/definition";
import { addYears, formatHumanDate, isDateKey, yearOfDateKey } from "@/lib/utils/date";
import type { DatePartOrder, IntentKind, ParsedIntent } from "@/types/landing/intent";

export function datePartOrder(locale?: string): DatePartOrder {
  try {
    const order = new Intl.DateTimeFormat(locale, {
      year: "numeric",
      month: "numeric",
      day: "numeric",
      timeZone: "UTC",
    })
      .formatToParts(new Date(DATE_ORDER_PROBE_UTC))
      .filter((part) => part.type === "year" || part.type === "month" || part.type === "day")
      .map((part) => part.type.charAt(0))
      .join("");

    if (order === "mdy") return "mdy";
    if (order.startsWith("y")) return "ymd";
    return "dmy";
  } catch {
    return "dmy";
  }
}

function toDateKey(year: number, month: number, day: number) {
  const key = `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  return isDateKey(key) ? key : null;
}

function resolveYear(raw: string, todayKey: string) {
  if (raw.length !== 2) {
    return Number(raw);
  }

  const recent = INTENT_LIMITS.twoDigitYearBase + Number(raw);
  return recent <= yearOfDateKey(todayKey) + INTENT_LIMITS.twoDigitYearWindow
    ? recent
    : recent - INTENT_LIMITS.yearsPerCentury;
}

function monthFromName(token: string) {
  if (token.length < INTENT_LIMITS.minMonthPrefix || !ALPHA_TOKEN_PATTERN.test(token)) {
    return null;
  }

  const index = MONTH_NAMES.findIndex((name) => name.startsWith(token));
  return index === -1 ? null : index + 1;
}

function parseNumericDate(input: string, todayKey: string, locale?: string) {
  const match = input.match(NUMERIC_DATE_PATTERN);

  if (!match) {
    return null;
  }

  const first = Number(match[1]);
  const second = Number(match[2]);
  const year = resolveYear(match[3], todayKey);
  const monthFirst = datePartOrder(locale) === "mdy";
  const [month, day] = monthFirst ? [first, second] : [second, first];

  if (month > 12 && day <= 12) {
    return toDateKey(year, day, month);
  }

  return toDateKey(year, month, day);
}

function parseTextDate(input: string, todayKey: string) {
  const tokens = input.toLowerCase().split(DATE_TOKEN_SPLIT_PATTERN).filter(Boolean);

  if (tokens.length !== 3) {
    return null;
  }

  const monthIndex = tokens.findIndex((token) => monthFromName(token) !== null);

  if (monthIndex === -1) {
    return null;
  }

  const month = monthFromName(tokens[monthIndex]);
  const numbers = tokens
    .filter((_, index) => index !== monthIndex)
    .map((token) => token.match(ORDINAL_SUFFIX_PATTERN)?.[1] ?? token);

  if (month === null || !numbers.every((token) => DIGITS_PATTERN.test(token))) {
    return null;
  }

  const yearIndex = numbers.findIndex((token) => token.length === 4);
  const yearToken = yearIndex === -1 ? numbers[1] : numbers[yearIndex];
  const dayToken = yearIndex === -1 ? numbers[0] : numbers[1 - yearIndex];

  if (dayToken.length > 2 || (yearToken.length !== 2 && yearToken.length !== 4)) {
    return null;
  }

  return toDateKey(resolveYear(yearToken, todayKey), month, Number(dayToken));
}

export function parseDateInput(input: string, todayKey: string, locale?: string) {
  const value = input.trim();
  const iso = value.match(ISO_LIKE_DATE_PATTERN);

  if (iso) {
    return toDateKey(Number(iso[1]), Number(iso[2]), Number(iso[3]));
  }

  return parseNumericDate(value, todayKey, locale) ?? parseTextDate(value, todayKey);
}

export function parseGithubUsername(input: string) {
  const value = input.trim();
  const username = value.match(GITHUB_HANDLE_PATTERN)?.[1] ?? value.match(GITHUB_PROFILE_URL_PATTERN)?.[1];

  return username && GITHUB_USERNAME_PATTERN.test(username) ? username : null;
}

function intent(kind: IntentKind, slug: string | null, params: Record<string, string>, echo = INTENT_ECHOES[kind]): ParsedIntent {
  return { kind, slug, params, label: INTENT_LABELS[kind], echo };
}

export function parseIntent(input: string, todayKey: string, locale?: string): ParsedIntent {
  const value = input.trim();

  if (!value) {
    return intent("none", null, {}, "");
  }

  const username = parseGithubUsername(value);

  if (username) {
    return intent("github", INTENT_SLUGS.github, { [GITHUB_FIELD_KEYS.username]: username });
  }

  const dateKey = parseDateInput(value, todayKey, locale);

  if (dateKey && dateKey <= todayKey && dateKey >= addYears(todayKey, -INTENT_LIMITS.maxAgeYears)) {
    return intent("birthday", INTENT_SLUGS.birthday, {
      [LIFE_FIELD_KEYS.birthDate]: dateKey,
      [LIFE_FIELD_KEYS.unit]: INTENT_LIFE_UNIT,
    });
  }

  if (dateKey && dateKey > todayKey && dateKey <= addYears(todayKey, INTENT_LIMITS.maxCountdownYears)) {
    return intent("countdown", INTENT_SLUGS.countdown, {
      [COUNTDOWN_FIELD_KEYS.target]: dateKey,
      [COUNTDOWN_FIELD_KEYS.title]: formatHumanDate(dateKey),
    });
  }

  return intent("none", null, {});
}
