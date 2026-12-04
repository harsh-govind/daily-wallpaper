import { isValidTimeZone, parseDateKey } from "@/lib/utils/date";

export function utcOffsetMinutes(timeZone: string, dateKey: string) {
  if (!isValidTimeZone(timeZone)) {
    return 0;
  }

  const instant = new Date(parseDateKey(dateKey).getTime() + 12 * 3_600_000);
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).formatToParts(instant);
  const read = (type: string) => Number(parts.find((part) => part.type === type)?.value ?? 0);
  const local = Date.UTC(read("year"), read("month") - 1, read("day"), read("hour"), read("minute"));

  return Math.round((local - instant.getTime()) / 60_000);
}

export function formatClockMinutes(minutes: number, hour12: boolean) {
  const total = ((Math.round(minutes) % 1440) + 1440) % 1440;
  const hours = Math.floor(total / 60);
  const mins = String(total % 60).padStart(2, "0");

  if (!hour12) {
    return `${String(hours).padStart(2, "0")}:${mins}`;
  }

  return `${hours % 12 || 12}:${mins} ${hours < 12 ? "AM" : "PM"}`;
}

export function formatDuration(minutes: number) {
  const total = Math.round(minutes);
  return `${Math.floor(total / 60)}h ${String(total % 60).padStart(2, "0")}m`;
}
