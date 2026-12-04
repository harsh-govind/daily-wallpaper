import { SKY_CALENDAR_FIELD_KEYS } from "@/constants/templates/sky-calendar/definition";
import { moonState } from "@/lib/astronomy/moon";
import { meteorEvents, moonEvents, seasonEvents } from "@/lib/astronomy/sky-events";
import type { OptionReader } from "@/lib/templates/options";
import { daysAwayLabel, shortDateLabel } from "@/lib/templates/relative";
import { yearOfDateKey } from "@/lib/utils/date";
import { renderListView } from "@/services/templates/shared/views/list-view";
import type { ListRow } from "@/types/templates/charts";
import type {
  FooterLine,
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";
import type { SkyEvent } from "@/types/templates/sky";

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const hemisphere = options.string(SKY_CALENDAR_FIELD_KEYS.hemisphere) === "south" ? "south" : "north";
  const year = yearOfDateKey(context.todayKey);
  const from = new Date(`${context.todayKey}T00:00:00Z`);
  const events: SkyEvent[] = [
    ...(options.boolean(SKY_CALENDAR_FIELD_KEYS.moons)
      ? moonEvents(from, context.timeZone, options.boolean(SKY_CALENDAR_FIELD_KEYS.moonNames), hemisphere)
      : []),
    ...(options.boolean(SKY_CALENDAR_FIELD_KEYS.seasons)
      ? [year, year + 1].flatMap((candidate) => seasonEvents(candidate, context.timeZone, hemisphere))
      : []),
    ...(options.boolean(SKY_CALENDAR_FIELD_KEYS.meteors) ? meteorEvents(year) : []),
  ];

  if (!events.length) {
    return { ok: false, status: 400, error: "Turn on at least one kind of event." };
  }

  const count = Number(options.string(SKY_CALENDAR_FIELD_KEYS.count)) || 6;
  const rows: ListRow[] = events
    .filter((event) => event.date >= context.todayKey)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, count)
    .map((event, index) => ({
      key: `${event.date}-${index}`,
      leading: shortDateLabel(event.date),
      title: event.title,
      detail: event.detail,
      trailing: daysAwayLabel(context.todayKey, event.date),
      emphasis: event.date === context.todayKey,
    }));
  const moon = moonState(context.todayKey);
  const footer: FooterLine[] = [
    { text: `Tonight: ${moon.name.toLowerCase()}, ${Math.round(moon.illumination * 100)}% lit`, tone: "muted" },
  ];

  return {
    ok: true,
    fileLabel: "sky-calendar",
    render: (renderContext) => renderListView(rows, footer, renderContext),
  };
}

export const SKY_CALENDAR_SERVER_MODULE: TemplateServerModule = { generate };
