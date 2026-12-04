import { AWAKE_HOURS } from "@/constants/templates/team-hours/grid";
import { utcOffsetMinutes } from "@/lib/utils/timezone";
import type { TeamPlace, TeamRow } from "@/types/templates/team";

export function teamRow(place: TeamPlace, yourZone: string, todayKey: string, start: number, end: number): TeamRow {
  const shift = (utcOffsetMinutes(place.timeZone, todayKey) - utcOffsetMinutes(yourZone, todayKey)) / 60;
  const hourAt = (hour: number) => (((hour + 0.5 + shift) % 24) + 24) % 24;
  const working = Array.from({ length: 24 }, (_, hour) => hourAt(hour) >= start && hourAt(hour) < end);
  const awake = Array.from({ length: 24 }, (_, hour) => hourAt(hour) >= AWAKE_HOURS.start && hourAt(hour) < AWAKE_HOURS.end);
  const sign = shift >= 0 ? "+" : "−";
  const magnitude = Math.abs(shift);
  const amount = Number.isInteger(magnitude) ? String(magnitude) : magnitude.toFixed(1);

  return { label: place.label, detail: shift === 0 ? "same time" : `${sign}${amount}h`, working, awake };
}

export function sharedHourRanges(rows: TeamRow[]) {
  const shared = Array.from({ length: 24 }, (_, hour) => rows.every((row) => row.working[hour]));
  const ranges: { start: number; end: number }[] = [];

  shared.forEach((isShared, hour) => {
    const last = ranges.at(-1);
    if (!isShared) return;
    if (last && last.end === hour) last.end = hour + 1;
    else ranges.push({ start: hour, end: hour + 1 });
  });

  return { shared, ranges };
}
