import { AIR_QUALITY_FIELD_KEYS } from "@/constants/templates/air-quality/definition";
import {
  AQI_BANDS,
  AQI_CLEAN_WINDOW_HOURS,
  AQI_FORECAST_DAYS,
  AQI_SCALE_MAX,
  AQI_WAKING_HOURS,
} from "@/constants/templates/air-quality/bands";
import { LOCATION_FIELD_KEYS } from "@/constants/templates/shared/locations";
import type { OptionReader } from "@/lib/templates/options";
import { sampleAirQuality } from "@/lib/templates/weather";
import { formatClockMinutes } from "@/lib/utils/timezone";
import { renderBarChart } from "@/services/templates/shared/views/bar-chart";
import { fetchHourlyAirQuality } from "@/services/templates/sources/air-quality";
import { resolveLocation } from "@/services/templates/sources/resolve-location";
import type { ChartLabel } from "@/types/templates/charts";
import type {
  FooterLine,
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";
import type { HourlyValue } from "@/types/templates/sources";

function cleanestWindow(values: HourlyValue[]) {
  let best = { start: 0, average: Infinity };

  for (let index = 0; index + AQI_CLEAN_WINDOW_HOURS <= values.length; index += 1) {
    const hour = Number(values[index].time.slice(11, 13));
    if (hour < AQI_WAKING_HOURS.start || hour + AQI_CLEAN_WINDOW_HOURS > AQI_WAKING_HOURS.end) continue;
    const window = values.slice(index, index + AQI_CLEAN_WINDOW_HOURS);
    const average = window.reduce((sum, entry) => sum + entry.value, 0) / window.length;
    if (average < best.average) best = { start: hour, average };
  }

  return Number.isFinite(best.average) ? best : null;
}

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const location = await resolveLocation(options.string(LOCATION_FIELD_KEYS.city), context);

  if (!location) {
    return { ok: false, status: 404, error: "Couldn't find that city. Try a larger nearby city." };
  }

  const scale = options.string(AIR_QUALITY_FIELD_KEYS.index) === "european" ? "european" : "us";
  const values = context.sample
    ? sampleAirQuality(context.todayKey, AQI_SCALE_MAX[scale])
    : await fetchHourlyAirQuality(location, scale === "us" ? "us_aqi" : "european_aqi", AQI_FORECAST_DAYS);

  if (!values?.length) {
    return { ok: false, status: 502, error: "No air quality forecast for that city right now." };
  }

  const bands = AQI_BANDS[scale];
  const bandOf = (value: number) => bands.find((band) => value <= band.max) ?? bands[bands.length - 1];
  const hour12 = options.string(AIR_QUALITY_FIELD_KEYS.clock) !== "24";
  const clock = (hour: number) => formatClockMinutes(hour * 60, hour12);
  const today = values.filter((entry) => entry.time.startsWith(context.todayKey));
  const peak = today.reduce((best, entry) => (entry.value > best.value ? entry : best), today[0] ?? values[0]);
  const window = cleanestWindow(today);
  const counts = new Map<string, number>();
  today.forEach((entry) => counts.set(bandOf(entry.value).label, (counts.get(bandOf(entry.value).label) ?? 0) + 1));
  const mostly = [...counts].sort((a, b) => b[1] - a[1])[0]?.[0] ?? bandOf(peak.value).label;
  const labels: ChartLabel[] = values.flatMap((entry, index) => {
    const hour = Number(entry.time.slice(11, 13));
    if (hour === 0) return [{ index, text: entry.time.startsWith(context.todayKey) ? "Today" : "Tomorrow" }];
    if (hour === 12) return [{ index, text: clock(12).replace(":00", "") }];
    return [];
  });
  const footer: FooterLine[] = [
    { text: `Mostly ${mostly.toLowerCase()} today · peak ${Math.round(peak.value)} at ${clock(Number(peak.time.slice(11, 13)))}`, tone: "primary" },
    {
      text: window
        ? `Cleanest air ${clock(window.start)}–${clock(window.start + AQI_CLEAN_WINDOW_HOURS)} · ${location.name}`
        : location.name,
      tone: "muted",
    },
  ];

  return {
    ok: true,
    fileLabel: `air-${location.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    render: (renderContext) =>
      renderBarChart(
        {
          bars: values.map((entry) => ({
            key: entry.time,
            ratio: entry.value / AQI_SCALE_MAX[scale],
            color: bandOf(entry.value).color,
            faded: !entry.time.startsWith(context.todayKey),
          })),
          labels,
        },
        footer,
        renderContext,
      ),
  };
}

export const AIR_QUALITY_SERVER_MODULE: TemplateServerModule = { generate };
