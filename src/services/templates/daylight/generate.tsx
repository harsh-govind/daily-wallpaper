import { SUN_ALTITUDE } from "@/constants/astronomy/constants";
import { DAYLIGHT_FIELD_KEYS } from "@/constants/templates/daylight/definition";
import { LOCATION_FIELD_KEYS } from "@/constants/templates/shared/locations";
import { sunTimes } from "@/lib/astronomy/sun";
import type { OptionReader } from "@/lib/templates/options";
import { addDays, eachDateKeyOfYear, yearOfDateKey } from "@/lib/utils/date";
import { formatClockMinutes, formatDuration, utcOffsetMinutes } from "@/lib/utils/timezone";
import { renderDaylight } from "@/services/templates/daylight/view";
import { resolveLocation } from "@/services/templates/sources/resolve-location";
import type { SunTimes } from "@/types/astronomy/sun";
import type { DaylightSpan } from "@/types/templates/daylight";
import type {
  FooterLine,
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";
import type { GeoLocation } from "@/types/templates/sources";

function bounds(times: SunTimes) {
  if (times.kind === "normal") return { start: times.sunriseMinutes, end: times.sunsetMinutes };
  return times.kind === "polar-day" ? { start: 0, end: 1440 } : { start: 720, end: 720 };
}

function timesFor(date: string, location: GeoLocation, altitude: number) {
  return sunTimes(date, location.latitude, location.longitude, utcOffsetMinutes(location.timeZone, date), altitude);
}

function describeToday(today: SunTimes, yesterday: SunTimes, hour12: boolean, place: string): FooterLine[] {
  const change = Math.round(today.daylightMinutes - yesterday.daylightMinutes);
  const changeText =
    change === 0 ? "same as yesterday" : `${change > 0 ? "+" : "−"}${Math.abs(change)} min vs yesterday`;

  if (today.kind !== "normal") {
    return [
      { text: today.kind === "polar-day" ? `Midnight sun in ${place}` : `Polar night in ${place}`, tone: "primary" },
      { text: changeText, tone: "muted" },
    ];
  }

  return [
    {
      text: `↑ ${formatClockMinutes(today.sunriseMinutes, hour12)}   ↓ ${formatClockMinutes(today.sunsetMinutes, hour12)}`,
      tone: "primary",
    },
    { text: `${formatDuration(today.daylightMinutes)} of daylight · ${changeText}`, tone: "muted" },
  ];
}

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const location = await resolveLocation(options.string(LOCATION_FIELD_KEYS.city), context);

  if (!location) {
    return { ok: false, status: 404, error: "Couldn't find that city. Try a larger nearby city." };
  }

  const hour12 = options.string(DAYLIGHT_FIELD_KEYS.clock) !== "24";
  const showTwilight = options.boolean(DAYLIGHT_FIELD_KEYS.twilight);
  const spans: DaylightSpan[] = eachDateKeyOfYear(yearOfDateKey(context.todayKey)).map((date) => {
    const sun = bounds(timesFor(date, location, SUN_ALTITUDE.sunrise));
    const twilight = bounds(timesFor(date, location, SUN_ALTITUDE.civilTwilight));

    return { date, ...sun, twilightStart: twilight.start, twilightEnd: twilight.end };
  });
  const footer = describeToday(
    timesFor(context.todayKey, location, SUN_ALTITUDE.sunrise),
    timesFor(addDays(context.todayKey, -1), location, SUN_ALTITUDE.sunrise),
    hour12,
    location.name,
  );

  return {
    ok: true,
    fileLabel: `daylight-${location.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    render: (renderContext) =>
      renderDaylight(spans, context.todayKey, showTwilight, hour12, footer, renderContext),
  };
}

export const DAYLIGHT_SERVER_MODULE: TemplateServerModule = { generate };
