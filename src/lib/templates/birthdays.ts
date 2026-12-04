import { isDateKey } from "@/lib/utils/date";
import type { BirthdayEntry, UpcomingBirthday } from "@/types/templates/birthdays";

const BIRTHDAY_LINE = /^(?:(\d{4})-)?(\d{1,2})-(\d{1,2})\s+(.+)$/;

export function parseBirthdays(text: string): BirthdayEntry[] {
  return text.split("\n").flatMap((line) => {
    const match = line.trim().match(BIRTHDAY_LINE);

    if (!match) {
      return [];
    }

    const month = Number(match[2]);
    const day = Number(match[3]);

    if (!isDateKey(`2000-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`)) {
      return [];
    }

    return [{ name: match[4].trim(), month, day, year: match[1] ? Number(match[1]) : null }];
  });
}

function occurrence(entry: BirthdayEntry, year: number) {
  const key = `${year}-${String(entry.month).padStart(2, "0")}-${String(entry.day).padStart(2, "0")}`;
  return isDateKey(key) ? key : `${year}-03-01`;
}

export function upcomingBirthdays(entries: BirthdayEntry[], todayKey: string): UpcomingBirthday[] {
  const year = Number(todayKey.slice(0, 4));

  return entries
    .map((entry) => {
      const thisYear = occurrence(entry, year);
      const date = thisYear >= todayKey ? thisYear : occurrence(entry, year + 1);
      const age = entry.year === null ? null : Number(date.slice(0, 4)) - entry.year;
      return { ...entry, date, age: age !== null && age >= 0 ? age : null };
    })
    .sort((a, b) => a.date.localeCompare(b.date));
}
