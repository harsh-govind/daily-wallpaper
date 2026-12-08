import { ACTIVITY_STAT_IDS, DAY_LABEL_IDS, STREAK_HIGHLIGHT_IDS } from "@/constants/templates/shared/activity";
import { SHARED_FIELD_KEYS } from "@/constants/templates/shared/field-factories";
import { DATE_RANGE_IDS, DAY_LAYOUTS } from "@/constants/templates/shared/ranges";
import {
  activityLevels,
  computeActivityStats,
  dayLabel,
  daysLeftInRange,
  formatActivityStat,
  streakDates,
} from "@/lib/templates/activity";
import { resolveDateRange } from "@/lib/templates/date-ranges";
import { oneOf, type OptionReader } from "@/lib/templates/options";
import { sampleActivityCounts } from "@/lib/templates/sample";
import { eachDateKeyBetween } from "@/lib/utils/date";
import { renderDays } from "@/services/templates/shared/views/grid-views";
import type { ActivityCounts } from "@/types/templates/activity";
import type { DayEntry } from "@/types/templates/days";
import type { DateRange } from "@/types/templates/ranges";
import type {
  FooterLine,
  TemplateLoadContext,
  TemplateResult,
} from "@/types/templates/render";

type ActivityGeneratorInput = {
  options: OptionReader;
  context: TemplateLoadContext;
  fetchCounts: (range: DateRange) => Promise<ActivityCounts | null>;
  notFoundError: string;
  unit: { singular: string; plural: string };
  fileLabel: string;
  secondLine?: () => string | null;
};

export async function generateActivityWallpaper({
  options,
  context,
  fetchCounts,
  notFoundError,
  unit,
  fileLabel,
  secondLine,
}: ActivityGeneratorInput): Promise<TemplateResult> {
  const weekStart = Number(options.string(SHARED_FIELD_KEYS.weekStart) || 1);
  const range = resolveDateRange(
    oneOf(options.string(SHARED_FIELD_KEYS.range), DATE_RANGE_IDS, "this-year"),
    context.todayKey,
    weekStart,
    options.number(SHARED_FIELD_KEYS.year),
  );
  const dates = eachDateKeyBetween(range.start, range.end);
  const counts = context.sample
    ? sampleActivityCounts(dates, fileLabel)
    : await fetchCounts(range);

  if (!counts) {
    return { ok: false, status: 404, error: notFoundError };
  }

  const pastCounts = dates
    .filter((date) => date <= context.todayKey)
    .map((date) => counts.get(date) ?? 0);
  const levelOf = activityLevels(pastCounts, options.string(SHARED_FIELD_KEYS.levels));
  const labelMode = oneOf(options.string(SHARED_FIELD_KEYS.dayLabels), DAY_LABEL_IDS, "none");
  const streak = streakDates(
    dates,
    counts,
    context.todayKey,
    oneOf(options.string(SHARED_FIELD_KEYS.streak), STREAK_HIGHLIGHT_IDS, "none"),
  );
  const days: DayEntry[] = dates.map((date) => {
    const isFuture = date > context.todayKey;
    const count = counts.get(date) ?? 0;

    return {
      date,
      cell: {
        key: date,
        tone: isFuture ? "future" : streak.has(date) ? "highlight" : "level",
        level: isFuture ? 0 : levelOf(count),
        isToday: date === context.todayKey,
        label: dayLabel(labelMode, date, count, isFuture),
      },
    };
  });
  const stats = computeActivityStats(dates, counts, context.todayKey);
  const daysLeft = daysLeftInRange(range.end, context.todayKey);
  const statLine = (key: string) =>
    formatActivityStat(
      oneOf(options.string(key), ACTIVITY_STAT_IDS, "none"),
      stats,
      unit,
      range.label,
      daysLeft,
    );
  const lines: FooterLine[] = [
    { text: statLine(SHARED_FIELD_KEYS.primaryStat) ?? "", tone: "primary" },
    { text: secondLine?.() ?? statLine(SHARED_FIELD_KEYS.secondaryStat) ?? "", tone: "muted" },
  ];
  const footer = lines.filter((line) => line.text);
  const layout = oneOf(options.string(SHARED_FIELD_KEYS.layout), DAY_LAYOUTS, "flow");

  return {
    ok: true,
    fileLabel,
    render: (renderContext) => renderDays(days, layout, weekStart, footer, renderContext),
  };
}
