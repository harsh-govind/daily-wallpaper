import { COUNTDOWN_FIELD_KEYS } from "@/constants/templates/countdown/definition";
import { COUNTDOWN_MAX_DOTS } from "@/constants/templates/countdown/limits";
import { parseEventLines } from "@/lib/templates/events";
import { autoColumns } from "@/lib/templates/day-cells";
import type { OptionReader } from "@/lib/templates/options";
import { daysBetween, eachDateKeyBetween, formatHumanDate } from "@/lib/utils/date";
import { renderCellGrid } from "@/services/templates/shared/views/grid-views";
import { renderHero } from "@/services/templates/shared/views/hero";
import type {
  Cell,
  FooterLine,
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";

function daysPhrase(days: number) {
  return `${days.toLocaleString("en-US")} ${days === 1 ? "day" : "days"}`;
}

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const title = options.string(COUNTDOWN_FIELD_KEYS.title) || "The big day";
  const target = options.string(COUNTDOWN_FIELD_KEYS.target);
  const requestedStart = options.string(COUNTDOWN_FIELD_KEYS.start);
  const start = requestedStart && requestedStart < target ? requestedStart : context.todayKey;
  const remaining = daysBetween(context.todayKey, target);
  const span = Math.max(1, daysBetween(start, target));
  const progress = Math.min(1, Math.max(0, daysBetween(start, context.todayKey) / span));
  const nextEvent = parseEventLines(options.string(COUNTDOWN_FIELD_KEYS.events)).find(
    (event) => event.date >= context.todayKey,
  );
  const headline =
    remaining > 0
      ? `${daysPhrase(remaining)} until ${title}`
      : remaining === 0
        ? `${title} is today`
        : `${daysPhrase(-remaining)} since ${title}`;
  const secondLine = nextEvent
    ? `Next: ${nextEvent.name} in ${daysPhrase(daysBetween(context.todayKey, nextEvent.date))}`
    : `${Math.round(progress * 100)}% of the way · ${formatHumanDate(target)}`;
  const footer: FooterLine[] = [
    { text: headline, tone: "primary" },
    { text: secondLine, tone: "muted" },
  ];
  const display = options.string(COUNTDOWN_FIELD_KEYS.display);

  if (display === "number" || display === "bar") {
    const heroFooter = footer.slice(1);

    return {
      ok: true,
      fileLabel: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      render: (renderContext) =>
        renderHero(
          {
            eyebrow: title,
            value: String(Math.abs(remaining)),
            label: remaining >= 0 ? (remaining === 1 ? "day to go" : "days to go") : "days since",
            progress: display === "bar" ? progress : undefined,
          },
          heroFooter,
          renderContext,
        ),
    };
  }

  const dates = eachDateKeyBetween(start, target).slice(-COUNTDOWN_MAX_DOTS);
  const cells: Cell[] = dates.map((date) => ({
    key: date,
    tone: date === target ? "highlight" : date <= context.todayKey ? "accent" : "empty",
    isToday: date === context.todayKey,
  }));

  return {
    ok: true,
    fileLabel: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    render: (renderContext) => renderCellGrid(cells, autoColumns(cells.length), footer, renderContext, "flow"),
  };
}

export const COUNTDOWN_SERVER_MODULE: TemplateServerModule = { generate };
