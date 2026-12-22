import { STREAK_FIELD_KEYS } from "@/constants/templates/streak/definition";
import { STREAK_MAX_DOTS } from "@/constants/templates/streak/milestones";
import { milestoneBounds } from "@/lib/templates/milestones";
import { autoColumns } from "@/lib/templates/day-cells";
import type { OptionReader } from "@/lib/templates/options";
import { daysBetween, pluralDays } from "@/lib/utils/date";
import { renderCellGrid } from "@/services/templates/shared/views/grid-views";
import { renderHero } from "@/services/templates/shared/views/hero";
import type {
  Cell,
  FooterLine,
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const days = daysBetween(options.string(STREAK_FIELD_KEYS.start), context.todayKey);

  if (days < 0) {
    return { ok: false, status: 400, error: "The start date is in the future." };
  }

  const title = options.string(STREAK_FIELD_KEYS.title).trim() || "Streak";
  const { previous, next } = milestoneBounds(days, options.string(STREAK_FIELD_KEYS.goal));
  const toGo = next - days;
  const total = next <= STREAK_MAX_DOTS ? next : Math.min(next - previous, STREAK_MAX_DOTS);
  const filled = Math.max(0, total - toGo);
  const reachedToday = days > 0 && days === previous;
  const footer: FooterLine[] = [
    { text: `${pluralDays(days)} · ${title}`, tone: "primary" },
    {
      text: reachedToday
        ? `${pluralDays(days)} reached today. Next: ${next.toLocaleString("en-US")}`
        : `${pluralDays(toGo)} to ${next.toLocaleString("en-US")}`,
      tone: reachedToday ? "accent" : "muted",
    },
  ];
  const fileLabel = `streak-${days}`;

  if (options.string(STREAK_FIELD_KEYS.display) === "number") {
    return {
      ok: true,
      fileLabel,
      render: (renderContext) =>
        renderHero(
          {
            eyebrow: title,
            value: days.toLocaleString("en-US"),
            label: days === 1 ? "day" : "days",
            progress: (days - previous) / (next - previous),
          },
          footer.slice(1),
          renderContext,
        ),
    };
  }

  const cells: Cell[] = Array.from({ length: total }, (_, index) => ({
    key: String(index),
    tone: index < filled ? "accent" : "empty",
    isToday: index === filled - 1,
  }));

  return {
    ok: true,
    fileLabel,
    render: (renderContext) => renderCellGrid(cells, autoColumns(total), footer, renderContext, "flow"),
  };
}

export const STREAK_SERVER_MODULE: TemplateServerModule = { generate };
