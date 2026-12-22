import { GOAL_PACE_FIELD_KEYS } from "@/constants/templates/goal-pace/definition";
import { autoColumns } from "@/lib/templates/day-cells";
import type { OptionReader } from "@/lib/templates/options";
import { daysBetween, formatHumanDate } from "@/lib/utils/date";
import { renderCellGrid } from "@/services/templates/shared/views/grid-views";
import type {
  Cell,
  FooterLine,
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";

function paceText(done: number, target: number, expected: number, unit: string) {
  if (done >= target) return "Goal reached";
  const difference = done - expected;
  const amount = Math.round(Math.abs(difference));
  if (amount === 0) return "Right on pace";
  return `${amount} ${unit} ${difference > 0 ? "ahead of" : "behind"} pace`;
}

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const start = options.string(GOAL_PACE_FIELD_KEYS.start);
  const end = options.string(GOAL_PACE_FIELD_KEYS.end);

  if (end <= start) {
    return { ok: false, status: 400, error: "The end date needs to be after the start date." };
  }

  const target = Math.max(1, Math.round(options.number(GOAL_PACE_FIELD_KEYS.target)));
  const done = Math.min(target, Math.max(0, Math.round(options.number(GOAL_PACE_FIELD_KEYS.done))));
  const unit = options.string(GOAL_PACE_FIELD_KEYS.unit).trim() || "done";
  const title = options.string(GOAL_PACE_FIELD_KEYS.title).trim() || "Goal";
  const span = daysBetween(start, end);
  const elapsed = Math.min(span, Math.max(0, daysBetween(start, context.todayKey)));
  const expected = (target * elapsed) / span;
  const marker = Math.min(target, Math.max(1, Math.round(expected))) - 1;
  const cells: Cell[] = Array.from({ length: target }, (_, index) => ({
    key: String(index),
    tone: index < done ? "accent" : "empty",
    isToday: elapsed > 0 && index === marker,
  }));
  const daysLeft = daysBetween(context.todayKey, end);
  const remaining = target - done;
  const perWeek = daysLeft > 0 ? (remaining / daysLeft) * 7 : remaining;
  const footer: FooterLine[] = [
    { text: `${title} · ${done} of ${target} ${unit}`, tone: "primary" },
    {
      text:
        remaining === 0
          ? paceText(done, target, expected, unit)
          : `${paceText(done, target, expected, unit)} · ${perWeek < 10 ? perWeek.toFixed(1) : Math.round(perWeek)} a week to finish by ${formatHumanDate(end)}`,
      tone: remaining === 0 ? "accent" : "muted",
    },
  ];

  return {
    ok: true,
    fileLabel: "goal-pace",
    render: (renderContext) => renderCellGrid(cells, autoColumns(target), footer, renderContext, "flow"),
  };
}

export const GOAL_PACE_SERVER_MODULE: TemplateServerModule = { generate };
