import {
  HUE_DEGREES,
  HUE_EXCLUDED_BANDS,
  HUE_FALLBACK,
  HUE_SEQUENCE_STEP,
  LAUNCH_BAND_ENABLED,
  LAUNCH_HUE_BAND,
  LAUNCH_WEEK_LAST_DAY,
} from "@/constants/landing/color";
import { DEFAULT_LIFESPAN_YEARS, LIFE_WEEKS_PER_YEAR, MEAN_DAYS_PER_YEAR, MS_PER_DAY } from "@/constants/landing/today";
import { dayOfYear as dayOfYearKey, daysBetween, isDateKey, parseDateKey, yearOfDateKey } from "@/lib/utils/date";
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
