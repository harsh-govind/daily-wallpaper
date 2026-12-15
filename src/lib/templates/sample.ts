import { SAMPLE_DATE_WINDOW_DAYS } from "@/constants/templates/shared/api";
import { daysBetween, isDateKey } from "@/lib/utils/date";

export function seededRandom(seed: string) {
  let hash = 2166136261;

  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return () => {
    hash += 0x6d2b79f5;
    let value = hash;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export function sampleActivityCounts(dates: string[], seed: string): Map<string, number> {
  const random = seededRandom(seed);

  return new Map(
    dates.map((date) => {
      const roll = random();
      return [date, roll < 0.28 ? 0 : Math.round(roll * roll * 14)];
    }),
  );
}

export function resolveSampleToday(requested: string | null, todayKey: string, sample: boolean) {
  if (!sample || !requested || !isDateKey(requested)) {
    return todayKey;
  }

  return Math.abs(daysBetween(todayKey, requested)) <= SAMPLE_DATE_WINDOW_DAYS ? requested : todayKey;
}
