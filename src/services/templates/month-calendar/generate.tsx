import { MONTH_CALENDAR_FIELD_KEYS } from "@/constants/templates/month-calendar/definition";
import { MONTH_CALENDAR_SPANS } from "@/constants/templates/month-calendar/spans";
import { parseEventLines } from "@/lib/templates/events";
import type { OptionReader } from "@/lib/templates/options";
import {
  addMonths,
  daysBetween,
  eachDateKeyBetween,
  endOfMonth,
  formatMonthLong,
  isWeekend,
  isoWeekNumber,
  pluralDays,
  startOfMonth,
  yearOfDateKey,
} from "@/lib/utils/date";
import { renderDays } from "@/services/templates/shared/views/grid-views";
import { fetchPublicHolidays } from "@/services/templates/sources/holidays";
import type { DayEntry } from "@/types/templates/days";
import type { DatedEvent } from "@/types/templates/events";
import type {
  CellTone,
  FooterLine,
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";

function upcomingText(event: DatedEvent | undefined, todayKey: string) {
  if (!event) return null;
  const days = daysBetween(todayKey, event.date);
  if (days === 0) return `${event.name} today`;
  return days === 1 ? `${event.name} tomorrow` : `${event.name} in ${pluralDays(days)}`;
}

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const span = MONTH_CALENDAR_SPANS[options.string(MONTH_CALENDAR_FIELD_KEYS.month)] ?? 1;
  const start = startOfMonth(context.todayKey);
  const end = endOfMonth(addMonths(start, span - 1));
  const events = parseEventLines(options.string(MONTH_CALENDAR_FIELD_KEYS.events));
  const holidays =
    options.boolean(MONTH_CALENDAR_FIELD_KEYS.holidays) && !context.sample
      ? (
          await fetchPublicHolidays(options.string(MONTH_CALENDAR_FIELD_KEYS.country), [
            ...new Set([yearOfDateKey(start), yearOfDateKey(end)]),
          ])
        ).sort((a, b) => a.date.localeCompare(b.date))
      : [];
  const eventDates = new Set(events.map((event) => event.date));
  const holidayDates = new Set(holidays.map((holiday) => holiday.date));
  const pastStyle = options.string(MONTH_CALENDAR_FIELD_KEYS.pastStyle);
  const shadeWeekends = options.boolean(MONTH_CALENDAR_FIELD_KEYS.weekends);
  const numbers = options.boolean(MONTH_CALENDAR_FIELD_KEYS.numbers);
  const toneFor = (date: string): { tone: CellTone; level?: number } => {
    if (eventDates.has(date)) return { tone: "highlight" };
    if (holidayDates.has(date)) return { tone: "level", level: 3 };
    if (date < context.todayKey && pastStyle === "filled") return { tone: "accent" };
    if (date < context.todayKey && pastStyle === "faded") return { tone: "future" };
    return shadeWeekends && isWeekend(date) ? { tone: "dim" } : { tone: "empty" };
  };
  const days: DayEntry[] = eachDateKeyBetween(start, end).map((date) => ({
    date,
    cell: {
      key: date,
      ...toneFor(date),
      isToday: date === context.todayKey,
      label: numbers ? String(Number(date.slice(8))) : undefined,
    },
  }));
  const nextEvent = upcomingText(
    events.find((event) => event.date >= context.todayKey),
    context.todayKey,
  );
  const nextHoliday = upcomingText(
    holidays.find((holiday) => holiday.date >= context.todayKey),
    context.todayKey,
  );
  const monthEnd = endOfMonth(context.todayKey);
  const daysLeft = daysBetween(context.todayKey, monthEnd);
  const footer: FooterLine[] = [
    {
      text: nextEvent ?? `${formatMonthLong(context.todayKey)} · ${pluralDays(daysLeft)} left`,
      tone: "primary",
    },
    { text: nextHoliday ?? `Week ${isoWeekNumber(context.todayKey)}`, tone: "muted" },
  ];
  const weekStart = Number(options.string(MONTH_CALENDAR_FIELD_KEYS.weekStart) || 1);

  return {
    ok: true,
    fileLabel: `calendar-${start.slice(0, 7)}`,
    render: (renderContext) => renderDays(days, "months", weekStart, footer, renderContext),
  };
}

export const MONTH_CALENDAR_SERVER_MODULE: TemplateServerModule = { generate };
