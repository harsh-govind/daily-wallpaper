import { DAY_PROGRESS_FIELD_KEYS } from "@/constants/templates/day-progress/definition";
import type { OptionReader } from "@/lib/templates/options";
import { minutesNowInTimeZone } from "@/lib/utils/date";
import { formatClockMinutes, formatDuration } from "@/lib/utils/timezone";
import { renderCellGrid } from "@/services/templates/shared/views/grid-views";
import type {
  Cell,
  FooterLine,
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";

const COLUMNS_BY_RESOLUTION: Record<number, number> = { 60: 6, 30: 8, 15: 12 };
const SAMPLE_MINUTES = 14 * 60 + 20;

function isAwake(minute: number, wake: number, sleep: number) {
  return wake <= sleep ? minute >= wake && minute < sleep : minute >= wake || minute < sleep;
}

function awakeMinutesLeft(now: number, wake: number, sleep: number) {
  let left = 0;

  for (let minute = now; minute < 1440; minute += 1) {
    if (isAwake(minute, wake, sleep)) left += 1;
  }

  return left;
}

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const resolution = Number(options.string(DAY_PROGRESS_FIELD_KEYS.resolution)) || 30;
  const wake = options.number(DAY_PROGRESS_FIELD_KEYS.wake) * 60;
  const sleep = (options.number(DAY_PROGRESS_FIELD_KEYS.sleep) % 24) * 60;
  const sleepStyle = options.string(DAY_PROGRESS_FIELD_KEYS.sleepStyle);
  const hour12 = options.string(DAY_PROGRESS_FIELD_KEYS.clock) !== "24";
  const now = context.sample ? SAMPLE_MINUTES : minutesNowInTimeZone(context.timeZone);
  const slots = Array.from({ length: 1440 / resolution }, (_, index) => index * resolution);
  const cells: Cell[] = slots.flatMap((start) => {
    const awake = isAwake(start, wake, sleep);

    if (!awake && sleepStyle === "hide") {
      return [];
    }

    const isCurrent = now >= start && now < start + resolution;
    const isPast = start + resolution <= now;
    const dimmed = !awake && sleepStyle === "dim";
    const tone: Cell["tone"] = isPast || isCurrent ? (dimmed ? "dim" : "accent") : dimmed ? "future" : "empty";

    return [{ key: String(start), tone, isToday: isCurrent }];
  });
  const awakeLeft = awakeMinutesLeft(now, wake, sleep);
  const footer: FooterLine[] = [
    {
      text:
        sleepStyle === "show"
          ? `${formatDuration(1440 - now)} left today`
          : `${formatDuration(awakeLeft)} of waking time left`,
      tone: "primary",
    },
    { text: `${Math.floor((now / 1440) * 100)}% of today · ${formatClockMinutes(now, hour12)}`, tone: "muted" },
  ];

  return {
    ok: true,
    render: (renderContext) =>
      renderCellGrid(cells, COLUMNS_BY_RESOLUTION[resolution] ?? 8, footer, renderContext, "flow"),
  };
}

export const DAY_PROGRESS_SERVER_MODULE: TemplateServerModule = { generate };
