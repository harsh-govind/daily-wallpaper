import { SUN_ALTITUDE } from "@/constants/astronomy/constants";
import { LOCATION_FIELD_KEYS } from "@/constants/templates/shared/locations";
import { SUN_DIAL_FIELD_KEYS } from "@/constants/templates/sun-dial/definition";
import { sunTimes } from "@/lib/astronomy/sun";
import type { OptionReader } from "@/lib/templates/options";
import { addDays } from "@/lib/utils/date";
import { formatClockMinutes, formatDuration, utcOffsetMinutes } from "@/lib/utils/timezone";
import { renderSunDial } from "@/services/templates/sun-dial/view";
import { resolveLocation } from "@/services/templates/sources/resolve-location";
import type { SunTimes } from "@/types/astronomy/sun";
import type { DialArc } from "@/types/templates/sun-dial";
import type {
  FooterLine,
  Palette,
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";
import type { GeoLocation } from "@/types/templates/sources";

function timesAt(date: string, location: GeoLocation, altitude: number) {
  return sunTimes(date, location.latitude, location.longitude, utcOffsetMinutes(location.timeZone, date), altitude);
}

function span(times: SunTimes, color: string): DialArc[] {
  if (times.kind === "polar-night") return [];
  if (times.kind === "polar-day") return [{ from: 0, to: 1440, color }];
  return [{ from: times.sunriseMinutes, to: times.sunsetMinutes, color }];
}

function buildArcs(day: SunTimes, twilight: SunTimes, golden: SunTimes, showGolden: boolean, palette: Palette) {
  const arcs = [...span(twilight, palette.levels[1]), ...span(day, palette.levels[3])];

  if (showGolden && day.kind === "normal" && golden.kind === "normal") {
    arcs.push({ from: golden.sunriseMinutes, to: golden.sunsetMinutes, color: palette.accent });
  } else if (!showGolden || golden.kind !== "polar-night") {
    arcs.push(...span(day, palette.accent));
  }

  return arcs;
}

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const location = await resolveLocation(options.string(LOCATION_FIELD_KEYS.city), context);

  if (!location) {
    return { ok: false, status: 404, error: "Couldn't find that city. Try a larger nearby city." };
  }

  const hour12 = options.string(SUN_DIAL_FIELD_KEYS.clock) !== "24";
  const day = timesAt(context.todayKey, location, SUN_ALTITUDE.sunrise);
  const twilight = timesAt(context.todayKey, location, SUN_ALTITUDE.civilTwilight);
  const golden = timesAt(context.todayKey, location, SUN_ALTITUDE.goldenHour);
  const yesterday = timesAt(addDays(context.todayKey, -1), location, SUN_ALTITUDE.sunrise);
  const change = Math.round(day.daylightMinutes - yesterday.daylightMinutes);
  const changeText = change === 0 ? "Same as yesterday" : `${change > 0 ? "+" : "−"}${Math.abs(change)} min vs yesterday`;
  const footer: FooterLine[] =
    day.kind === "normal"
      ? [
          {
            text: `↑ ${formatClockMinutes(day.sunriseMinutes, hour12)}   ↓ ${formatClockMinutes(day.sunsetMinutes, hour12)}`,
            tone: "primary",
          },
          { text: `${location.name} · ${changeText}`, tone: "muted" },
        ]
      : [
          { text: day.kind === "polar-day" ? "The sun doesn't set today" : "The sun doesn't rise today", tone: "primary" },
          { text: location.name, tone: "muted" },
        ];
  const showGolden = options.boolean(SUN_DIAL_FIELD_KEYS.goldenHour);

  return {
    ok: true,
    fileLabel: `sun-dial-${location.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    render: (renderContext) =>
      renderSunDial(
        {
          arcs: buildArcs(day, twilight, golden, showGolden, renderContext.palette),
          markers: day.kind === "normal" ? [day.sunriseMinutes, day.sunsetMinutes] : [],
          hourMarks: Number(options.string(SUN_DIAL_FIELD_KEYS.hours) || 0),
          hour12,
          centerValue: formatDuration(day.daylightMinutes),
          centerLabel: "of daylight",
        },
        footer,
        renderContext,
      ),
  };
}

export const SUN_DIAL_SERVER_MODULE: TemplateServerModule = { generate };
