import { SOLAR_TERMS_FIELD_KEYS } from "@/constants/templates/solar-terms/definition";
import { SOLAR_TERM_COLUMNS, SOLAR_TERM_COUNT } from "@/constants/templates/solar-terms/grid";
import { SOLAR_TERM_NAMINGS, SOLAR_TERMS } from "@/constants/templates/solar-terms/terms";
import { solarCycleStart, solarTermIndex } from "@/lib/astronomy/solar-terms";
import { oneOf, type OptionReader } from "@/lib/templates/options";
import { addDays, daysBetween } from "@/lib/utils/date";
import { renderCellGrid } from "@/services/templates/shared/views/grid-views";
import type {
  FooterLine,
  GridCell,
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const naming = oneOf(options.string(SOLAR_TERMS_FIELD_KEYS.naming), SOLAR_TERM_NAMINGS, "english");
  const start = solarCycleStart(context.todayKey);
  const rows: string[][] = Array.from({ length: SOLAR_TERM_COUNT }, () => []);

  for (let date = start, guard = 0; guard < 370; guard += 1, date = addDays(date, 1)) {
    const index = solarTermIndex(date);

    if (guard > 0 && index === 0 && solarTermIndex(addDays(date, -1)) !== 0) {
      break;
    }

    rows[index].push(date);
  }

  const currentIndex = solarTermIndex(context.todayKey);
  const cells: GridCell[] = rows.flatMap((dates, index) => {
    const row: GridCell[] = dates.slice(0, SOLAR_TERM_COLUMNS).map((date) => ({
      key: date,
      tone: date <= context.todayKey ? "accent" : index === currentIndex ? "future" : "empty",
      isToday: date === context.todayKey,
    }));

    return [...row, ...Array.from({ length: SOLAR_TERM_COLUMNS - row.length }, () => null)];
  });
  const nextIndex = (currentIndex + 1) % SOLAR_TERM_COUNT;
  const lastDay = rows[SOLAR_TERM_COUNT - 1].at(-1);
  const nextStart = nextIndex === 0 ? lastDay && addDays(lastDay, 1) : rows[nextIndex][0];
  const daysToNext = nextStart ? daysBetween(context.todayKey, nextStart) : null;
  const footer: FooterLine[] = [
    { text: SOLAR_TERMS[currentIndex][naming], tone: "primary" },
    {
      text:
        daysToNext !== null && daysToNext > 0
          ? `${SOLAR_TERMS[nextIndex][naming]} in ${daysToNext} ${daysToNext === 1 ? "day" : "days"}`
          : `Term ${currentIndex + 1} of ${SOLAR_TERM_COUNT}`,
      tone: "muted",
    },
  ];

  return {
    ok: true,
    fileLabel: "solar-terms",
    render: (renderContext) => renderCellGrid(cells, SOLAR_TERM_COLUMNS, footer, renderContext),
  };
}

export const SOLAR_TERMS_SERVER_MODULE: TemplateServerModule = { generate };
