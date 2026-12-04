import { MOON_FIELD_KEYS } from "@/constants/templates/moon/definition";
import { daysUntilPhase, moonState } from "@/lib/astronomy/moon";
import type { OptionReader } from "@/lib/templates/options";
import { addDays, eachDateKeyBetween, endOfMonth, formatMonthLong, startOfMonth } from "@/lib/utils/date";
import { renderDays } from "@/services/templates/shared/views/grid-views";
import type { DayEntry } from "@/types/templates/days";
import type {
  FooterLine,
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";

function resolveDates(period: string, todayKey: string) {
  if (period === "next-60") {
    return eachDateKeyBetween(todayKey, addDays(todayKey, 59));
  }

  if (period === "year") {
    return eachDateKeyBetween(`${todayKey.slice(0, 4)}-01-01`, `${todayKey.slice(0, 4)}-12-31`);
  }

  return eachDateKeyBetween(startOfMonth(todayKey), endOfMonth(todayKey));
}

function untilPhrase(label: string, days: number | null) {
  if (days === null) return null;
  return days === 1 ? `${label} tomorrow` : `${label} in ${days} days`;
}

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const period = options.string(MOON_FIELD_KEYS.period);
  const mirror = options.string(MOON_FIELD_KEYS.hemisphere) === "south";
  const weekStart = Number(options.string(MOON_FIELD_KEYS.weekStart) || 1);
  const days: DayEntry[] = resolveDates(period, context.todayKey).map((date) => ({
    date,
    cell: {
      key: date,
      tone: date < context.todayKey ? "dim" : "accent",
      isToday: date === context.todayKey,
      moonPhase: moonState(date).phase,
      mirrorMoon: mirror,
    },
  }));
  const today = moonState(context.todayKey);
  const nextFull = untilPhrase("Full moon", daysUntilPhase(context.todayKey, 0.5));
  const nextNew = untilPhrase("New moon", daysUntilPhase(context.todayKey, 0));
  const fullSooner = (daysUntilPhase(context.todayKey, 0.5) ?? 99) <= (daysUntilPhase(context.todayKey, 0) ?? 99);
  const footer: FooterLine[] = [
    { text: `${today.name} · ${Math.round(today.illumination * 100)}% lit`, tone: "primary" },
    { text: (fullSooner ? nextFull : nextNew) ?? formatMonthLong(context.todayKey), tone: "muted" },
  ];
  const layout = period === "next-60" || options.string(MOON_FIELD_KEYS.layout) === "flow" ? "flow" : "months";

  return {
    ok: true,
    fileLabel: `moon-${period}`,
    render: (renderContext) => renderDays(days, layout, weekStart, footer, renderContext),
  };
}

export const MOON_SERVER_MODULE: TemplateServerModule = { generate };
