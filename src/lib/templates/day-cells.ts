import { formatMonthShort, startOfMonth, weekdayOf } from "@/lib/utils/date";
import type { DayEntry, MonthBlock } from "@/types/templates/days";
import type { GridCell } from "@/types/templates/render";

export function weekOffset(dateKey: string, weekStart: number) {
  return (weekdayOf(dateKey) - weekStart + 7) % 7;
}

export function autoColumns(count: number) {
  if (count <= 7) return count;
  if (count <= 31) return 7;
  if (count <= 100) return 10;
  return 15;
}

export function arrangeFlow(days: DayEntry[]): GridCell[] {
  return days.map((day) => day.cell);
}

export function arrangeWeeks(days: DayEntry[], weekStart: number): GridCell[] {
  if (!days.length) {
    return [];
  }

  const leading: GridCell[] = Array.from({ length: weekOffset(days[0].date, weekStart) }, () => null);
  return [...leading, ...arrangeFlow(days)];
}

export function groupByMonth(days: DayEntry[], weekStart: number): MonthBlock[] {
  const months = new Map<string, MonthBlock>();

  for (const day of days) {
    const key = startOfMonth(day.date);
    const block = months.get(key) ?? {
      key,
      label: formatMonthShort(key),
      offset: weekOffset(key, weekStart),
      days: [],
    };

    block.days.push(day);
    months.set(key, block);
  }

  return [...months.values()];
}

export function dayNumberInMonth(dateKey: string) {
  return Number(dateKey.slice(8, 10));
}
