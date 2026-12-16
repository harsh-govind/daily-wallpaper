import { HEADER_COPY } from "@/constants/app/shell";
import { currentTimeZone, dayOfYear, parseDateKey, todayInTimeZone, yearOfDateKey } from "@/lib/utils/date";
import type { TodayStamp } from "@/types/components/common";

export function todayStamp(todayKey: string = todayInTimeZone(currentTimeZone())): TodayStamp {
  const date = parseDateKey(todayKey);
  const weekday = date.toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" });
  const [year, month, day] = todayKey.split("-");

  return {
    date: `${weekday} ${day}.${month}.${year}`,
    day: HEADER_COPY.dayOfYear(dayOfYear(todayKey), dayOfYear(`${yearOfDateKey(todayKey)}-12-31`)),
  };
}
