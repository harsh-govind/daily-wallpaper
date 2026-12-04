import { KP_HISTORY_MS, KP_INTERVAL_MS, KP_MAX } from "@/constants/templates/aurora/viewline";
import { SUN_ALTITUDE } from "@/constants/astronomy/constants";
import { LOCATION_FIELD_KEYS } from "@/constants/templates/shared/locations";
import { sunTimes } from "@/lib/astronomy/sun";
import { geomagneticLatitude, kpNeeded } from "@/lib/astronomy/geomagnetic";
import type { OptionReader } from "@/lib/templates/options";
import { sampleKp } from "@/lib/templates/weather";
import { dateKeyInTimeZone } from "@/lib/utils/date";
import { utcOffsetMinutes } from "@/lib/utils/timezone";
import { renderBarChart } from "@/services/templates/shared/views/bar-chart";
import { resolveLocation } from "@/services/templates/sources/resolve-location";
import { fetchKpForecast } from "@/services/templates/sources/space-weather";
import type { ChartLabel } from "@/types/templates/charts";
import type { GeoLocation, KpReading } from "@/types/templates/sources";
import type {
  FooterLine,
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";

function localParts(time: string, timeZone: string) {
  const date = new Date(time);
  return {
    day: date.toLocaleDateString("en-US", { weekday: "short", timeZone }),
    hour: date.toLocaleTimeString("en-US", { hour: "numeric", timeZone }),
  };
}

function isDark(reading: KpReading, location: GeoLocation) {
  const middle = new Date(new Date(reading.time).getTime() + KP_INTERVAL_MS / 2);
  const dateKey = dateKeyInTimeZone(middle, location.timeZone);
  const offset = utcOffsetMinutes(location.timeZone, dateKey);
  const minutes = (((middle.getUTCHours() * 60 + middle.getUTCMinutes() + offset) % 1440) + 1440) % 1440;
  const sun = sunTimes(dateKey, location.latitude, location.longitude, offset, SUN_ALTITUDE.civilTwilight);

  if (sun.kind !== "normal") {
    return sun.kind === "polar-night";
  }

  return minutes < sun.sunriseMinutes || minutes > sun.sunsetMinutes;
}

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const location = await resolveLocation(options.string(LOCATION_FIELD_KEYS.city), context);

  if (!location) {
    return { ok: false, status: 404, error: "Couldn't find that city. Try a larger nearby city." };
  }

  const now = new Date();
  const readings = context.sample ? sampleKp(now) : await fetchKpForecast();

  if (!readings?.length) {
    return { ok: false, status: 502, error: "NOAA's space weather feed didn't answer. Try again soon." };
  }

  const windowStart = now.getTime() - KP_HISTORY_MS;
  const shown = readings.filter((reading) => new Date(reading.time).getTime() >= windowStart);
  const magnetic = geomagneticLatitude(location.latitude, location.longitude);
  const needed = kpNeeded(magnetic);
  const current = shown.findIndex((reading) => {
    const start = new Date(reading.time).getTime();
    return now.getTime() >= start && now.getTime() < start + KP_INTERVAL_MS;
  });
  const dark = shown.map((reading) => isDark(reading, location));
  const upcoming = shown.filter(
    (reading, index) => dark[index] && new Date(reading.time).getTime() >= now.getTime() - KP_INTERVAL_MS,
  );
  const best = upcoming.reduce((top, reading) => (reading.kp > top.kp ? reading : top), upcoming[0] ?? shown[shown.length - 1]);
  const bestParts = localParts(best.time, location.timeZone);
  const labels: ChartLabel[] = shown.flatMap((reading, index) => {
    const parts = localParts(reading.time, location.timeZone);
    const previous = index ? localParts(shown[index - 1].time, location.timeZone) : null;
    return !previous || previous.day !== parts.day ? [{ index, text: parts.day }] : [];
  });
  const visible = needed !== null && upcoming.length > 0 && best.kp >= needed;
  const place = location.name.split(",")[0];
  const footer: FooterLine[] = [
    {
      text: visible
        ? `Aurora possible ${bestParts.day} around ${bestParts.hour} · Kp ${best.kp.toFixed(1)}`
        : upcoming.length
          ? `Quiet after dark · max Kp ${best.kp.toFixed(1)}`
          : "No dark hours in the forecast",
      tone: visible ? "accent" : "primary",
    },
    {
      text:
        needed === null
          ? `${place} needs an extreme storm · ${Math.round(Math.abs(magnetic))}° magnetic latitude`
          : needed === 0
            ? `${place} sits under the aurora oval · any dark, clear night`
            : `${place} needs Kp ${needed}+ · ${Math.round(Math.abs(magnetic))}° magnetic latitude`,
      tone: "muted",
    },
  ];

  return {
    ok: true,
    fileLabel: `aurora-${location.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    render: (renderContext) =>
      renderBarChart(
        {
          bars: shown.map((reading, index) => ({
            key: reading.time,
            ratio: reading.kp / KP_MAX,
            color:
              needed !== null && reading.kp >= needed && dark[index]
                ? renderContext.palette.accent
                : dark[index]
                  ? renderContext.palette.levels[2]
                  : renderContext.palette.levels[1],
            faded: reading.kind !== "predicted",
          })),
          labels,
          threshold: needed ? { ratio: needed / KP_MAX, label: `Kp ${needed} · visible from ${place}` } : undefined,
          marker: current === -1 ? undefined : current,
        },
        footer,
        renderContext,
      ),
  };
}

export const AURORA_SERVER_MODULE: TemplateServerModule = { generate };
