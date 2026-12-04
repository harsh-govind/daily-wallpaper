import {
  addDays,
  addMonths,
  endOfMonth,
  formatMonthLong,
  startOfMonth,
  startOfQuarter,
  startOfWeek,
  yearOfDateKey,
} from "@/lib/utils/date";
import type { DateRange, DateRangeId } from "@/types/templates/ranges";

export function resolveDateRange(
  rangeId: DateRangeId,
  todayKey: string,
  weekStart: number,
  pickedYear: number,
): DateRange {
  const year = yearOfDateKey(todayKey);

  switch (rangeId) {
    case "this-year":
      return { start: `${year}-01-01`, end: `${year}-12-31`, label: String(year) };
    case "pick-year":
      return {
        start: `${pickedYear}-01-01`,
        end: `${pickedYear}-12-31`,
        label: String(pickedYear),
      };
    case "last-365":
      return { start: addDays(todayKey, -364), end: todayKey, label: "the last 365 days" };
    case "this-quarter": {
      const start = startOfQuarter(todayKey);
      return {
        start,
        end: endOfMonth(addMonths(start, 2)),
        label: `Q${Math.floor(Number(start.slice(5, 7)) / 3) + 1} ${year}`,
      };
    }
    case "last-90":
      return { start: addDays(todayKey, -89), end: todayKey, label: "the last 90 days" };
    case "this-month":
      return {
        start: startOfMonth(todayKey),
        end: endOfMonth(todayKey),
        label: formatMonthLong(todayKey),
      };
    case "last-30":
      return { start: addDays(todayKey, -29), end: todayKey, label: "the last 30 days" };
    case "this-week": {
      const start = startOfWeek(todayKey, weekStart);
      return { start, end: addDays(start, 6), label: "this week" };
    }
  }
}
