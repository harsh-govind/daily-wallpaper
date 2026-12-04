import { BIRTHDAYS_FIELD_KEYS } from "@/constants/templates/birthdays/definition";
import { parseBirthdays, upcomingBirthdays } from "@/lib/templates/birthdays";
import type { OptionReader } from "@/lib/templates/options";
import { daysAwayLabel, shortDateLabel } from "@/lib/templates/relative";
import { pluralDays, daysBetween } from "@/lib/utils/date";
import { renderListView } from "@/services/templates/shared/views/list-view";
import type { ListRow } from "@/types/templates/charts";
import type {
  FooterLine,
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const upcoming = upcomingBirthdays(parseBirthdays(options.string(BIRTHDAYS_FIELD_KEYS.people)), context.todayKey);

  if (!upcoming.length) {
    return { ok: false, status: 400, error: "Add at least one birthday, like 1990-02-14 Alex." };
  }

  const count = Number(options.string(BIRTHDAYS_FIELD_KEYS.count)) || 5;
  const rows: ListRow[] = upcoming.slice(0, count).map((person, index) => ({
    key: `${person.name}-${index}`,
    leading: shortDateLabel(person.date),
    title: person.name,
    detail: person.age === null ? undefined : `turns ${person.age}`,
    trailing: daysAwayLabel(context.todayKey, person.date),
    emphasis: person.date === context.todayKey,
  }));
  const today = upcoming.filter((person) => person.date === context.todayKey);
  const next = upcoming[0];
  const footer: FooterLine[] = today.length
    ? [{ text: `Happy birthday, ${today.map((person) => person.name).join(" & ")}`, tone: "accent" }]
    : [{ text: `${next.name} in ${pluralDays(daysBetween(context.todayKey, next.date))}`, tone: "muted" }];

  return {
    ok: true,
    fileLabel: "birthdays",
    render: (renderContext) => renderListView(rows, footer, renderContext),
  };
}

export const BIRTHDAYS_SERVER_MODULE: TemplateServerModule = { generate };
