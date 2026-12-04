import { daysBetween, pluralDays } from "@/lib/utils/date";

export function daysAwayLabel(todayKey: string, dateKey: string) {
  const days = daysBetween(todayKey, dateKey);
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  return days < 0 ? `${pluralDays(-days)} ago` : `${days}d`;
}

export function shortDateLabel(dateKey: string) {
  return new Date(`${dateKey}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
}
