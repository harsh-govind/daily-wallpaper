import {
  HUE_DEGREES,
  HUE_EXCLUDED_BANDS,
  HUE_FALLBACK,
  HUE_SEQUENCE_STEP,
  LAUNCH_BAND_ENABLED,
  LAUNCH_HUE_BAND,
  LAUNCH_WEEK_LAST_DAY,
} from "@/constants/landing/color";
import {
  DEFAULT_LIFESPAN_YEARS,
  LIFE_WEEKS_PER_YEAR,
  MEAN_DAYS_PER_YEAR,
  MS_PER_DAY,
  MS_PER_HOUR,
  MS_PER_SECOND,
  REFRESH_HOUR,
} from "@/constants/landing/today";
import {
  addDays,
  dateKeyInTimeZone,
  dayOfYear as dayOfYearKey,
  daysBetween,
  isDateKey,
  isValidTimeZone,
  parseDateKey,
  yearOfDateKey,
} from "@/lib/utils/date";
import type { HueBand } from "@/types/landing/color";
import type { LifeWeek } from "@/types/landing/today";

export function isLeapYear(year: number) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInYear(year: number) {
  return isLeapYear(year) ? 366 : 365;
}

export function dayOfYear(todayKey: string) {
  return dayOfYearKey(todayKey);
}

export function daysLeft(todayKey: string) {
  return daysInYear(yearOfDateKey(todayKey)) - dayOfYear(todayKey);
}

export function yearPercent(todayKey: string) {
  return Math.floor((dayOfYear(todayKey) / daysInYear(yearOfDateKey(todayKey))) * 1000) / 10;
}

export function weekOfLife(
  birthIso: string,
  todayIso: string,
  lifespanYears: number = DEFAULT_LIFESPAN_YEARS,
): LifeWeek | null {
  if (!isDateKey(birthIso) || !isDateKey(todayIso) || birthIso > todayIso || lifespanYears <= 0) {
    return null;
  }

  const totalWeeks = Math.round(lifespanYears * LIFE_WEEKS_PER_YEAR);
  const lived = Math.floor((daysBetween(birthIso, todayIso) / MEAN_DAYS_PER_YEAR) * LIFE_WEEKS_PER_YEAR);
  const week = Math.min(totalWeeks, lived + 1);

  return { week, totalWeeks, left: totalWeeks - week };
}

function zoneOffsetMs(instant: number, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
  }).formatToParts(new Date(instant));
  const read = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value ?? 0);
  const wall = Date.UTC(read("year"), read("month") - 1, read("day"), read("hour"), read("minute"), read("second"));

  return wall - Math.floor(instant / MS_PER_SECOND) * MS_PER_SECOND;
}

export function localTimeToInstant(dateKey: string, hour: number, timeZone: string) {
  const wall = parseDateKey(dateKey).getTime() + hour * MS_PER_HOUR;
  const guess = wall - zoneOffsetMs(wall, timeZone);

  return wall - zoneOffsetMs(guess, timeZone);
}

export function nextLocalSix(now: Date, timeZone: string) {
  const zone = isValidTimeZone(timeZone) ? timeZone : "UTC";
  const todayKey = dateKeyInTimeZone(now, zone);
  const today = localTimeToInstant(todayKey, REFRESH_HOUR, zone);

  if (today > now.getTime()) {
    return today - now.getTime();
  }

  return localTimeToInstant(addDays(todayKey, 1), REFRESH_HOUR, zone) - now.getTime();
}

function inBand(hue: number, [start, end]: HueBand) {
  return hue >= start && hue <= end;
}

export function isLaunchWeek(todayKey: string) {
  return LAUNCH_BAND_ENABLED && todayKey <= LAUNCH_WEEK_LAST_DAY;
}

export function allowedHues(launchWeek: boolean) {
  const bands = launchWeek ? [...HUE_EXCLUDED_BANDS, LAUNCH_HUE_BAND] : HUE_EXCLUDED_BANDS;

  return Array.from({ length: HUE_DEGREES }, (_, hue) => hue).filter(
    (hue) => !bands.some((band) => inBand(hue, band)),
  );
}

export function hueOfDay(todayKey: string, launchWeek: boolean = isLaunchWeek(todayKey)) {
  if (!isDateKey(todayKey)) {
    return HUE_FALLBACK;
  }

  const hues = allowedHues(launchWeek);
  const dayNumber = Math.round(parseDateKey(todayKey).getTime() / MS_PER_DAY);
  const position = (dayNumber * HUE_SEQUENCE_STEP) % 1;

  return hues[Math.floor(((position + 1) % 1) * hues.length)] ?? HUE_FALLBACK;
}
