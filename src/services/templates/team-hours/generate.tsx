import { TEAM_HOURS_FIELD_KEYS } from "@/constants/templates/team-hours/definition";
import { TEAM_HOURS_MAX_PLACES } from "@/constants/templates/team-hours/grid";
import type { OptionReader } from "@/lib/templates/options";
import { sharedHourRanges, teamRow } from "@/lib/templates/team";
import { isValidTimeZone } from "@/lib/utils/date";
import { formatClockMinutes } from "@/lib/utils/timezone";
import { geocodeCity } from "@/services/templates/sources/geocoding";
import { renderTeamHours } from "@/services/templates/team-hours/view";
import type {
  FooterLine,
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";
import type { TeamPlace } from "@/types/templates/team";

async function resolvePlace(line: string, sample: boolean): Promise<TeamPlace | null> {
  const [query, ...rest] = line.split(",");
  const place = query.trim();
  const label = rest.join(",").trim();

  if (place.includes("/") && isValidTimeZone(place)) {
    return { label: label || place.split("/").at(-1)?.replaceAll("_", " ") || place, timeZone: place };
  }

  if (sample) {
    return null;
  }

  const location = await geocodeCity(place);
  return location ? { label: label || location.name.split(",")[0], timeZone: location.timeZone } : null;
}

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const lines = options
    .string(TEAM_HOURS_FIELD_KEYS.places)
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, TEAM_HOURS_MAX_PLACES);

  if (!lines.length) {
    return { ok: false, status: 400, error: "Add at least one city or time zone." };
  }

  const resolved = await Promise.all(lines.map((line) => resolvePlace(line, context.sample)));
  const missing = lines.find((_, index) => !resolved[index]);

  if (missing) {
    return { ok: false, status: 404, error: `Couldn't find “${missing.split(",")[0].trim()}”. Try a bigger city or a zone like Asia/Tokyo.` };
  }

  const start = options.number(TEAM_HOURS_FIELD_KEYS.dayStart);
  const end = Math.max(start + 1, options.number(TEAM_HOURS_FIELD_KEYS.dayEnd));
  const places = resolved.flatMap((place) => (place ? [place] : []));
  const rows = [{ label: "You", timeZone: context.timeZone }, ...places].map((place) =>
    teamRow(place, context.timeZone, context.todayKey, start, end),
  );
  const hour12 = options.string(TEAM_HOURS_FIELD_KEYS.clock) === "12";
  const { shared, ranges } = sharedHourRanges(rows);
  const clock = (hour: number) => formatClockMinutes(hour * 60, hour12);
  const footer: FooterLine[] = [
    {
      text: ranges.length
        ? `Everyone's working ${ranges.map((range) => `${clock(range.start)}–${clock(range.end)}`).join(", ")}`
        : "No hour where everyone's working",
      tone: "primary",
    },
    { text: `${places.length + 1} places · shown in your time`, tone: "muted" },
  ];
  const hourLabel = (hour: number) => (hour12 ? `${hour % 12 || 12}${hour < 12 ? "a" : "p"}` : String(hour).padStart(2, "0"));

  return {
    ok: true,
    fileLabel: "team-hours",
    render: (renderContext) => renderTeamHours(rows, shared, hourLabel, footer, renderContext),
  };
}

export const TEAM_HOURS_SERVER_MODULE: TemplateServerModule = { generate };
