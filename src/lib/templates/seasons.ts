import {
  NORTHERN_SEASON_NAMES,
  SOUTHERN_SEASON_NAMES,
} from "@/constants/templates/year-progress/seasons";
import { addMonths, endOfMonth, monthOfDateKey, yearOfDateKey } from "@/lib/utils/date";
import type { DateRange } from "@/types/templates/ranges";

export function meteorologicalSeason(todayKey: string, hemisphere: "north" | "south"): DateRange {
  const month = monthOfDateKey(todayKey);
  const index = Math.floor(((month + 1) % 12) / 3);
  const startMonth = (index * 3 + 11) % 12;
  const startYear = startMonth === 11 && month < 2 ? yearOfDateKey(todayKey) - 1 : yearOfDateKey(todayKey);
  const start = `${startYear}-${String(startMonth + 1).padStart(2, "0")}-01`;
  const names = hemisphere === "north" ? NORTHERN_SEASON_NAMES : SOUTHERN_SEASON_NAMES;

  return { start, end: endOfMonth(addMonths(start, 2)), label: names[index] };
}
