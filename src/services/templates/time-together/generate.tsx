import { TIME_TOGETHER_FIELD_KEYS } from "@/constants/templates/time-together/definition";
import { DAYS_PER_YEAR, MOMENT_WORDS, TIME_TOGETHER_MAX_DOTS } from "@/constants/templates/time-together/moments";
import { autoColumns } from "@/lib/templates/day-cells";
import type { OptionReader } from "@/lib/templates/options";
import { addYears, daysBetween, isDateKey } from "@/lib/utils/date";
import { renderCellGrid } from "@/services/templates/shared/views/grid-views";
import type {
  Cell,
  FooterLine,
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const birthDate = options.string(TIME_TOGETHER_FIELD_KEYS.birthDate);

  if (birthDate > context.todayKey) {
    return { ok: false, status: 400, error: "Their birthday is in the future." };
  }

  const lifespan = options.number(TIME_TOGETHER_FIELD_KEYS.lifespan);
  const perYear = Math.max(1, Math.round(options.number(TIME_TOGETHER_FIELD_KEYS.perYear)));
  const myBirthDate = options.string(TIME_TOGETHER_FIELD_KEYS.myBirthDate);
  const ends = [addYears(birthDate, lifespan), ...(isDateKey(myBirthDate) ? [addYears(myBirthDate, lifespan)] : [])];
  const end = ends.sort()[0];
  const yearsLeft = Math.max(0, daysBetween(context.todayKey, end) / DAYS_PER_YEAR);
  const remaining = Math.round(yearsLeft * perYear);
  const name = options.string(TIME_TOGETHER_FIELD_KEYS.name).trim() || "them";
  const words = MOMENT_WORDS[options.string(TIME_TOGETHER_FIELD_KEYS.moment)] ?? MOMENT_WORDS.visits;
  const word = remaining === 1 ? words.one : words.many;
  const footer: FooterLine[] =
    remaining === 0
      ? [
          { text: `Every ${words.one} with ${name} is a bonus now`, tone: "primary" },
          { text: "Make the next one count", tone: "muted" },
        ]
      : [
          { text: `About ${remaining.toLocaleString("en-US")} more ${word} with ${name}`, tone: "primary" },
          {
            text: `${perYear} a year for the next ${Math.round(yearsLeft)} ${Math.round(yearsLeft) === 1 ? "year" : "years"}`,
            tone: "muted",
          },
        ];
  const shown = Math.min(remaining, TIME_TOGETHER_MAX_DOTS);
  const cells: Cell[] = Array.from({ length: Math.max(1, shown) }, (_, index) => ({
    key: String(index),
    tone: shown ? "accent" : "empty",
    isToday: index === 0 && shown > 0,
  }));

  return {
    ok: true,
    fileLabel: `time-together-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    render: (renderContext) => renderCellGrid(cells, autoColumns(cells.length), footer, renderContext, "flow"),
  };
}

export const TIME_TOGETHER_SERVER_MODULE: TemplateServerModule = { generate };
