import { COMPACT_COUNT_THRESHOLD } from "@/constants/templates/shared/activity";
import { daysBetween, formatHumanDate } from "@/lib/utils/date";
import type {
  ActivityCounts,
  ActivityStatId,
  ActivityStats,
  DayLabelMode,
  StreakHighlight,
} from "@/types/templates/activity";

export function computeActivityStats(dates: string[], counts: ActivityCounts, todayKey: string): ActivityStats {
  const past = dates.filter((date) => date <= todayKey);
  let currentStreak = 0;
  let longestStreak = 0;
  let running = 0;
  let total = 0;
  let activeDays = 0;
  let bestDay: ActivityStats["bestDay"] = null;

  for (const date of past) {
    const count = counts.get(date) ?? 0;
    total += count;

    if (count > 0) {
      activeDays += 1;
      running += 1;
      longestStreak = Math.max(longestStreak, running);
      bestDay = !bestDay || count > bestDay.count ? { date, count } : bestDay;
    } else if (date !== todayKey) {
      running = 0;
    }
  }

  for (let index = past.length - 1; index >= 0; index -= 1) {
    const count = counts.get(past[index]) ?? 0;

    if (count > 0) {
      currentStreak += 1;
    } else if (past[index] !== todayKey) {
      break;
    }
  }

  return {
    total,
    activeDays,
    currentStreak,
    longestStreak,
    bestDay,
    average: past.length ? total / past.length : 0,
  };
}

export function activityLevels(values: number[], mode: string): (count: number) => number {
  const nonZero = values.filter((value) => value > 0).sort((a, b) => a - b);
  const max = nonZero.at(-1) ?? 0;

  if (mode === "binary") {
    return (count) => (count > 0 ? 4 : 0);
  }

  if (mode === "relative") {
    return (count) => (count <= 0 || !max ? 0 : Math.max(1, Math.ceil((count / max) * 4)));
  }

  const quartile = (fraction: number) => nonZero[Math.floor((nonZero.length - 1) * fraction)] ?? 0;
  const bounds = [quartile(0.25), quartile(0.5), quartile(0.75)];

  return (count) => (count <= 0 ? 0 : 1 + bounds.filter((bound) => count > bound).length);
}

export function formatActivityStat(
  stat: ActivityStatId,
  stats: ActivityStats,
  unit: { singular: string; plural: string },
  rangeLabel: string,
  daysLeft: number,
): string | null {
  const plural = (value: number, singular: string, many: string) =>
    `${value.toLocaleString("en-US")} ${value === 1 ? singular : many}`;

  switch (stat) {
    case "total":
      return `${plural(stats.total, unit.singular, unit.plural)} in ${rangeLabel}`;
    case "current-streak":
      return `${plural(stats.currentStreak, "day", "days")} current streak`;
    case "longest-streak":
      return `${plural(stats.longestStreak, "day", "days")} longest streak`;
    case "active-days":
      return `${plural(stats.activeDays, "active day", "active days")}`;
    case "best-day":
      return stats.bestDay
        ? `Best day ${formatHumanDate(stats.bestDay.date)} · ${stats.bestDay.count}`
        : null;
    case "average":
      return `${stats.average.toFixed(1)} ${unit.plural} a day`;
    case "days-left":
      return `${plural(daysLeft, "day", "days")} left`;
    case "none":
      return null;
  }
}

export function daysLeftInRange(endKey: string, todayKey: string) {
  return Math.max(0, daysBetween(todayKey, endKey));
}

export function streakDates(
  dates: string[],
  counts: ActivityCounts,
  todayKey: string,
  highlight: StreakHighlight,
): Set<string> {
  const past = dates.filter((date) => date <= todayKey);
  const active = (date: string) => (counts.get(date) ?? 0) > 0;

  if (highlight === "current") {
    const streak = new Set<string>();

    for (let index = past.length - 1; index >= 0; index -= 1) {
      if (active(past[index])) {
        streak.add(past[index]);
      } else if (past[index] !== todayKey) {
        break;
      }
    }

    return streak;
  }

  if (highlight === "longest") {
    let best: string[] = [];
    let run: string[] = [];

    for (const date of past) {
      if (active(date)) {
        run.push(date);

        if (run.length >= best.length) {
          best = [...run];
        }
      } else if (date !== todayKey) {
        run = [];
      }
    }

    return new Set(best);
  }

  return new Set();
}

function compactCount(count: number) {
  return count >= COMPACT_COUNT_THRESHOLD ? `${Math.floor(count / COMPACT_COUNT_THRESHOLD)}k` : String(count);
}

export function dayLabel(mode: DayLabelMode, date: string, count: number, isFuture: boolean) {
  if (mode === "date") {
    return String(Number(date.slice(8, 10)));
  }

  if (mode === "count" && !isFuture && count > 0) {
    return compactCount(count);
  }

  return undefined;
}
