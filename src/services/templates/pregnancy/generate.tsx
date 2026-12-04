import { PREGNANCY_FIELD_KEYS } from "@/constants/templates/pregnancy/definition";
import {
  BABY_SIZES,
  PREGNANCY_DAYS,
  PREGNANCY_WEEKS,
  TRIMESTER_STARTS,
} from "@/constants/templates/pregnancy/sizes";
import type { OptionReader } from "@/lib/templates/options";
import { addDays, daysBetween, pluralDays } from "@/lib/utils/date";
import { renderCellGrid } from "@/services/templates/shared/views/grid-views";
import type {
  Cell,
  FooterLine,
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";

function trimesterOf(week: number) {
  return TRIMESTER_STARTS.filter((start) => week >= start).length;
}

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const dueDate = options.string(PREGNANCY_FIELD_KEYS.dueDate);
  const start = addDays(dueDate, -PREGNANCY_DAYS);
  const elapsed = daysBetween(start, context.todayKey);

  if (elapsed < 0) {
    return { ok: false, status: 400, error: "That due date is more than 40 weeks away." };
  }

  const week = Math.min(PREGNANCY_WEEKS, Math.floor(elapsed / 7) + 1);
  const byDay = options.string(PREGNANCY_FIELD_KEYS.unit) === "day";
  const shade = options.boolean(PREGNANCY_FIELD_KEYS.trimesters);
  const count = byDay ? PREGNANCY_DAYS : PREGNANCY_WEEKS;
  const current = byDay ? elapsed : week - 1;
  const cells: Cell[] = Array.from({ length: count }, (_, index) => {
    const unitWeek = byDay ? Math.floor(index / 7) + 1 : index + 1;
    const done = index <= current;

    return {
      key: String(index),
      tone: done ? (shade ? "level" : "accent") : "empty",
      level: shade ? 1 + trimesterOf(unitWeek) : undefined,
      isToday: index === current && elapsed < PREGNANCY_DAYS,
    };
  });
  const remaining = daysBetween(context.todayKey, dueDate);
  const name = options.string(PREGNANCY_FIELD_KEYS.name).trim();
  const size = BABY_SIZES[week];
  const showSize = options.boolean(PREGNANCY_FIELD_KEYS.size) && size;
  const footer: FooterLine[] =
    remaining < 0
      ? [
          { text: `Due date was ${pluralDays(-remaining)} ago`, tone: "primary" },
          { text: name ? `Any day now, ${name}` : "Any day now", tone: "muted" },
        ]
      : [
          {
            text: showSize
              ? `Week ${week} · ${name || "Baby"} is the size of ${size}`
              : `Week ${week} · Trimester ${trimesterOf(week)}`,
            tone: "primary",
          },
          {
            text: remaining === 0 ? "Due today" : `${pluralDays(remaining)} to go`,
            tone: "muted",
          },
        ];

  return {
    ok: true,
    fileLabel: `pregnancy-week-${week}`,
    render: (renderContext) => renderCellGrid(cells, byDay ? 14 : 10, footer, renderContext),
  };
}

export const PREGNANCY_SERVER_MODULE: TemplateServerModule = { generate };
