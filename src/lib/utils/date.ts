import type { LockScreenClock } from "@/types/wallpaper/clock";

const DATE_KEY_FORMAT: Intl.DateTimeFormatOptions = {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
};

export function todayInTimeZone(timeZone: string | null | undefined): string {
  const format = (zone: string) =>
    new Intl.DateTimeFormat("en-CA", { ...DATE_KEY_FORMAT, timeZone: zone }).format(new Date());

  if (timeZone) {
    try {
      return format(timeZone);
    } catch {
      return format("UTC");
    }
  }

  return format("UTC");
}

export function currentTimeZone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone;
}

export function yearOfDateKey(dateKey: string) {
  return Number(dateKey.slice(0, 4));
}

export function eachDateKeyOfYear(year: number): string[] {
  const keys: string[] = [];
  const cursor = new Date(Date.UTC(year, 0, 1));

  while (cursor.getUTCFullYear() === year) {
    keys.push(cursor.toISOString().slice(0, 10));
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }

  return keys;
}

export function formatLockScreenClock(date: Date): LockScreenClock {
  return {
    date: date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }),
    time: date
      .toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })
      .replace(/\s?[AP]M$/i, ""),
  };
}
