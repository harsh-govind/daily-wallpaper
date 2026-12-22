import { LIFE_FIELD_KEYS } from "@/constants/templates/life-calendar/definition";
import type { OptionReader } from "@/lib/templates/options";
import { daysBetween, isDateKey } from "@/lib/utils/date";
import { renderCellGrid } from "@/services/templates/shared/views/grid-views";
import type {
  Cell,
  FooterLine,
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";

const UNITS = {
  weeks: { perYear: 52, columns: 52, singular: "week", plural: "weeks" },
  months: { perYear: 12, columns: 24, singular: "month", plural: "months" },
  years: { perYear: 1, columns: 10, singular: "year", plural: "years" },
} as const;

const DAYS_PER_YEAR = 365.2425;

function lifeText(
  kind: string,
  unit: (typeof UNITS)[keyof typeof UNITS],
  lived: number,
  total: number,
  ageDays: number,
  lifespan: number,
): string | null {
  const yearsLeft = Math.max(0, lifespan - ageDays / DAYS_PER_YEAR);
  const plural = (value: number, singular: string, many: string) =>
    `${value.toLocaleString("en-US")} ${value === 1 ? singular : many}`;

  switch (kind) {
    case "percent":
      return `${((lived / total) * 100).toFixed(1)}% of ${lifespan} years lived`;
    case "units-left":
      return `${plural(Math.max(0, total - lived), unit.singular, unit.plural)} left`;
    case "units-lived":
      return `${plural(lived, unit.singular, unit.plural)} lived`;
    case "summers-left":
      return `${plural(Math.floor(yearsLeft), "summer", "summers")} left`;
    case "weekends-left":
      return `${plural(Math.floor(yearsLeft * 52), "weekend", "weekends")} left`;
    case "age": {
      const years = Math.floor(ageDays / DAYS_PER_YEAR);
      const days = Math.floor(ageDays - years * DAYS_PER_YEAR);
      return `${years} years, ${days} days old`;
    }
    default:
      return null;
  }
}

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const birthDate = options.string(LIFE_FIELD_KEYS.birthDate);

  if (!isDateKey(birthDate) || birthDate > context.todayKey) {
    return { ok: false, status: 400, error: "Enter a birthday in the past." };
  }

  const lifespan = options.number(LIFE_FIELD_KEYS.lifespan);
  const unitKey = options.string(LIFE_FIELD_KEYS.unit);
  const unit = UNITS[unitKey === "weeks" || unitKey === "years" ? unitKey : "months"];
  const total = lifespan * unit.perYear;
  const ageDays = daysBetween(birthDate, context.todayKey);
  const lived = Math.min(total, Math.floor((ageDays / DAYS_PER_YEAR) * unit.perYear));
  const eras = options.boolean(LIFE_FIELD_KEYS.eras);
  const educationEnd = options.number(LIFE_FIELD_KEYS.educationEnd) * unit.perYear;
  const retirement = options.number(LIFE_FIELD_KEYS.retirement) * unit.perYear;
  const eraLevel = (index: number) => (index < educationEnd ? 2 : index < retirement ? 4 : 3);
  const cells: Cell[] = Array.from({ length: total }, (_, index) => {
    const isPast = index < lived;
    const isCurrent = index === lived;

    if (eras) {
      return {
        key: String(index),
        tone: isPast || isCurrent ? "level" : "empty",
        level: eraLevel(index),
        isToday: isCurrent,
      };
    }

    return { key: String(index), tone: isPast || isCurrent ? "accent" : "empty", isToday: isCurrent };
  });
  const footer: FooterLine[] = [
    { text: lifeText(options.string(LIFE_FIELD_KEYS.primaryText), unit, lived, total, ageDays, lifespan) ?? "", tone: "primary" as const },
    { text: lifeText(options.string(LIFE_FIELD_KEYS.secondaryText), unit, lived, total, ageDays, lifespan) ?? "", tone: "muted" as const },
  ].filter((line) => line.text);

  return {
    ok: true,
    fileLabel: `${lifespan}y-${unit.plural}`,
    render: (renderContext) => renderCellGrid(cells, unit.columns, footer, renderContext, unit.perYear === 1 ? "flow" : "lines"),
  };
}


export const LIFE_CALENDAR_SERVER_MODULE: TemplateServerModule = { generate };
