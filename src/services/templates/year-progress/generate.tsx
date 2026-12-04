import { SHARED_FIELD_KEYS } from "@/constants/templates/shared/field-factories";
import { DAY_LAYOUTS } from "@/constants/templates/shared/ranges";
import { YEAR_PROGRESS_FIELD_KEYS } from "@/constants/templates/year-progress/definition";
import { resolveDateRange } from "@/lib/templates/date-ranges";
import { oneOf, type OptionReader } from "@/lib/templates/options";
import { meteorologicalSeason } from "@/lib/templates/seasons";
import {
  daysBetween,
  eachDateKeyBetween,
  isWeekend,
  isoWeekNumber,
  yearOfDateKey,
} from "@/lib/utils/date";
import { renderDays } from "@/services/templates/shared/views/grid-views";
import { fetchPublicHolidays } from "@/services/templates/sources/holidays";
import type { DayEntry } from "@/types/templates/days";
import type { DateRange } from "@/types/templates/ranges";
import type {
  FooterLine,
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";
import type { Holiday } from "@/types/templates/sources";

function resolvePeriod(options: OptionReader, todayKey: string, weekStart: number): DateRange {
  const period = options.string(YEAR_PROGRESS_FIELD_KEYS.period);

  if (period === "season") {
    return meteorologicalSeason(
      todayKey,
      options.string(YEAR_PROGRESS_FIELD_KEYS.hemisphere) === "south" ? "south" : "north",
    );
  }

  const rangeId =
    period === "quarter"
      ? "this-quarter"
      : period === "month"
        ? "this-month"
        : period === "week"
          ? "this-week"
          : "this-year";

  return resolveDateRange(rangeId, todayKey, weekStart, yearOfDateKey(todayKey));
}

function progressText(
  kind: string,
  range: DateRange,
  todayKey: string,
  holidays: Holiday[],
): string | null {
  const total = daysBetween(range.start, range.end) + 1;
  const elapsed = Math.min(total, Math.max(0, daysBetween(range.start, todayKey) + 1));
  const left = total - elapsed;

  switch (kind) {
    case "days-left":
      return `${left} ${left === 1 ? "day" : "days"} left in ${range.label}`;
    case "percent":
      return `${Math.floor((elapsed / total) * 100)}% of ${range.label} complete`;
    case "day-of":
      return `Day ${elapsed} of ${total}`;
    case "week-number":
      return `Week ${isoWeekNumber(todayKey)}`;
    case "next-holiday": {
      const next = holidays.find((holiday) => holiday.date >= todayKey);
      if (!next) return null;
      const days = daysBetween(todayKey, next.date);
      return days === 0 ? `${next.name} today` : `${next.name} in ${days} ${days === 1 ? "day" : "days"}`;
    }
    default:
      return null;
  }
}

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const weekStart = Number(options.string(SHARED_FIELD_KEYS.weekStart) || 1);
  const range = resolvePeriod(options, context.todayKey, weekStart);
  const dates = eachDateKeyBetween(range.start, range.end);
  const holidays =
    options.boolean(YEAR_PROGRESS_FIELD_KEYS.holidays) && !context.sample
      ? (
          await fetchPublicHolidays(
            options.string(YEAR_PROGRESS_FIELD_KEYS.country),
            [...new Set([yearOfDateKey(range.start), yearOfDateKey(range.end), yearOfDateKey(context.todayKey) + 1])],
          )
        ).sort((a, b) => a.date.localeCompare(b.date))
      : [];
  const holidayDates = new Set(holidays.map((holiday) => holiday.date));
  const shadeWeekends = options.boolean(YEAR_PROGRESS_FIELD_KEYS.weekends);
  const days: DayEntry[] = dates.map((date) => {
    const isPast = date <= context.todayKey;
    const weekend = shadeWeekends && isWeekend(date);
    const holiday = holidayDates.has(date);

    return {
      date,
      cell: {
        key: date,
        tone: holiday ? "highlight" : isPast ? (weekend ? "dim" : "accent") : weekend ? "future" : "empty",
        isToday: date === context.todayKey,
      },
    };
  });
  const footer: FooterLine[] = [
    { text: progressText(options.string(YEAR_PROGRESS_FIELD_KEYS.primaryText), range, context.todayKey, holidays) ?? "", tone: "primary" as const },
    { text: progressText(options.string(YEAR_PROGRESS_FIELD_KEYS.secondaryText), range, context.todayKey, holidays) ?? "", tone: "muted" as const },
  ].filter((line) => line.text);
  const layout = oneOf(options.string(SHARED_FIELD_KEYS.layout), DAY_LAYOUTS, "flow");

  return {
    ok: true,
    fileLabel: range.label.toLowerCase().replace(/\s+/g, "-"),
    render: (renderContext) => renderDays(days, layout, weekStart, footer, renderContext),
  };
}

export const YEAR_PROGRESS_SERVER_MODULE: TemplateServerModule = { generate };
