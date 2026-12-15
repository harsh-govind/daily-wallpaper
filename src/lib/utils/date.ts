import type { LockScreenClock } from "@/types/wallpaper/clock";

const DAY_MS = 86_400_000;
const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const DATE_KEY_FORMAT: Intl.DateTimeFormatOptions = {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
};

export function isValidTimeZone(timeZone: string | null | undefined): timeZone is string {
  if (!timeZone) {
    return false;
  }

  try {
    new Intl.DateTimeFormat("en-US", { timeZone });
    return true;
  } catch {
    return false;
  }
}

export function todayInTimeZone(timeZone: string | null | undefined): string {
  return dateKeyInTimeZone(new Date(), timeZone);
}

export function dateKeyInTimeZone(date: Date, timeZone: string | null | undefined): string {
  return new Intl.DateTimeFormat("en-CA", {
    ...DATE_KEY_FORMAT,
    timeZone: isValidTimeZone(timeZone) ? timeZone : "UTC",
  }).format(date);
}

export function currentTimeZone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone;
}

export function isDateKey(value: string) {
  if (!DATE_KEY_PATTERN.test(value)) {
    return false;
  }

  const date = parseDateKey(value);
  return !Number.isNaN(date.getTime()) && formatDateKey(date) === value;
}

export function parseDateKey(dateKey: string) {
  return new Date(`${dateKey}T00:00:00.000Z`);
}

export function formatDateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function yearOfDateKey(dateKey: string) {
  return Number(dateKey.slice(0, 4));
}

export function monthOfDateKey(dateKey: string) {
  return Number(dateKey.slice(5, 7)) - 1;
}

export function addDays(dateKey: string, days: number) {
  return formatDateKey(new Date(parseDateKey(dateKey).getTime() + days * DAY_MS));
}

export function addMonths(dateKey: string, months: number) {
  const date = parseDateKey(dateKey);
  const day = date.getUTCDate();
  const target = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + months, 1));
  const lastDay = new Date(
    Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0),
  ).getUTCDate();

  target.setUTCDate(Math.min(day, lastDay));
  return formatDateKey(target);
}

export function addYears(dateKey: string, years: number) {
  return addMonths(dateKey, years * 12);
}

export function daysBetween(startKey: string, endKey: string) {
  return Math.round((parseDateKey(endKey).getTime() - parseDateKey(startKey).getTime()) / DAY_MS);
}

export function eachDateKeyBetween(startKey: string, endKey: string): string[] {
  const total = daysBetween(startKey, endKey);

  return Array.from({ length: Math.max(0, total + 1) }, (_, index) => addDays(startKey, index));
}

export function eachDateKeyOfYear(year: number): string[] {
  return eachDateKeyBetween(`${year}-01-01`, `${year}-12-31`);
}

export function weekdayOf(dateKey: string) {
  return parseDateKey(dateKey).getUTCDay();
}

export function startOfWeek(dateKey: string, weekStart: number) {
  return addDays(dateKey, -((weekdayOf(dateKey) - weekStart + 7) % 7));
}

export function startOfMonth(dateKey: string) {
  return `${dateKey.slice(0, 7)}-01`;
}

export function endOfMonth(dateKey: string) {
  return addDays(addMonths(startOfMonth(dateKey), 1), -1);
}

export function startOfQuarter(dateKey: string) {
  const month = Math.floor(monthOfDateKey(dateKey) / 3) * 3;
  return `${dateKey.slice(0, 4)}-${String(month + 1).padStart(2, "0")}-01`;
}

export function dayOfYear(dateKey: string) {
  return daysBetween(`${dateKey.slice(0, 4)}-01-01`, dateKey) + 1;
}

export function isWeekend(dateKey: string) {
  const weekday = weekdayOf(dateKey);
  return weekday === 0 || weekday === 6;
}

export function formatMonthShort(dateKey: string) {
  return parseDateKey(dateKey).toLocaleDateString("en-US", { month: "short", timeZone: "UTC" });
}

export function formatMonthLong(dateKey: string) {
  return parseDateKey(dateKey).toLocaleDateString("en-US", { month: "long", timeZone: "UTC" });
}

export function formatHumanDate(dateKey: string) {
  return parseDateKey(dateKey).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function minutesNowInTimeZone(timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
    timeZone: isValidTimeZone(timeZone) ? timeZone : "UTC",
  }).formatToParts(new Date());
  const read = (type: string) => Number(parts.find((part) => part.type === type)?.value ?? 0);

  return read("hour") * 60 + read("minute");
}

export function formatLockScreenClock(date: Date): LockScreenClock {
  return {
    date: date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }),
    time: date
      .toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })
      .replace(/\s?[AP]M$/i, ""),
  };
}

export function isoWeekNumber(dateKey: string) {
  const date = parseDateKey(dateKey);
  date.setUTCDate(date.getUTCDate() + 4 - (date.getUTCDay() || 7));
  const yearStart = Date.UTC(date.getUTCFullYear(), 0, 1);
  return Math.ceil(((date.getTime() - yearStart) / DAY_MS + 1) / 7);
}

export function formatLongDate(dateKey: string) {
  return parseDateKey(dateKey).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function pluralDays(days: number) {
  return `${days.toLocaleString("en-US")} ${Math.abs(days) === 1 ? "day" : "days"}`;
}

export function dateKeyToLocalDate(dateKey: string) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function localDateToDateKey(date: Date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}
