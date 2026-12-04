import { JULIAN_UNIX_EPOCH } from "@/constants/astronomy/constants";
import { parseDateKey } from "@/lib/utils/date";

export const DEG = Math.PI / 180;

export function julianDay(date: Date) {
  return date.getTime() / 86_400_000 + JULIAN_UNIX_EPOCH;
}

export function julianDayAtNoon(dateKey: string) {
  return julianDay(parseDateKey(dateKey)) + 0.5;
}

export function normalizeDegrees(value: number) {
  return ((value % 360) + 360) % 360;
}

export function dateFromJulian(julian: number) {
  return new Date((julian - JULIAN_UNIX_EPOCH) * 86_400_000);
}
