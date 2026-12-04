import { LOCATION_FIELD_KEYS } from "@/constants/templates/shared/locations";
import { WEEK_AHEAD_FIELD_KEYS } from "@/constants/templates/week-ahead/definition";
import { RAIN_LIKELY_PERCENT, STRIPE_SCALE_CELSIUS } from "@/constants/templates/week-ahead/weather";
import type { OptionReader } from "@/lib/templates/options";
import { stripeColor } from "@/lib/templates/temperature";
import { sampleForecast, weatherLabel } from "@/lib/templates/weather";
import { parseDateKey } from "@/lib/utils/date";
import { renderWeekAhead } from "@/services/templates/week-ahead/view";
import { fetchDailyForecast } from "@/services/templates/sources/forecast";
import { resolveLocation } from "@/services/templates/sources/resolve-location";
import type { ForecastRow } from "@/types/templates/forecast";
import type {
  FooterLine,
  Palette,
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";

function weekday(dateKey: string) {
  return parseDateKey(dateKey).toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" });
}

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const location = await resolveLocation(options.string(LOCATION_FIELD_KEYS.city), context);

  if (!location) {
    return { ok: false, status: 404, error: "Couldn't find that city. Try a larger nearby city." };
  }

  const fahrenheit = options.string(WEEK_AHEAD_FIELD_KEYS.unit) === "fahrenheit";
  const days = Number(options.string(WEEK_AHEAD_FIELD_KEYS.days)) || 7;
  const forecast = context.sample
    ? sampleForecast(context.todayKey, days, fahrenheit)
    : await fetchDailyForecast(location, days, fahrenheit ? "fahrenheit" : "celsius");

  if (!forecast?.length) {
    return { ok: false, status: 502, error: "The weather service didn't answer. Try again in a minute." };
  }

  const min = Math.min(...forecast.map((day) => day.low));
  const max = Math.max(...forecast.map((day) => day.high));
  const span = Math.max(1, max - min);
  const toCelsius = (value: number) => (fahrenheit ? (value - 32) / 1.8 : value);
  const usePalette = options.string(WEEK_AHEAD_FIELD_KEYS.colors) === "palette";
  const rows = (palette: Palette): ForecastRow[] =>
    forecast.map((day, index) => ({
      key: day.date,
      day: index === 0 ? "Today" : weekday(day.date),
      sky: weatherLabel(day.code),
      rain: `${Math.round(day.precipitation)}%`,
      rainy: day.precipitation >= RAIN_LIKELY_PERCENT,
      low: `${Math.round(day.low)}°`,
      high: `${Math.round(day.high)}°`,
      from: (day.low - min) / span,
      to: (day.high - min) / span,
      fromColor: usePalette ? palette.levels[2] : stripeColor(toCelsius(day.low), STRIPE_SCALE_CELSIUS.min, STRIPE_SCALE_CELSIUS.max),
      toColor: usePalette ? palette.accent : stripeColor(toCelsius(day.high), STRIPE_SCALE_CELSIUS.min, STRIPE_SCALE_CELSIUS.max),
    }));
  const rainyDays = forecast.filter((day, index) => index > 0 && day.precipitation >= RAIN_LIKELY_PERCENT);
  const warmest = forecast.reduce((best, day) => (day.high > best.high ? day : best), forecast[0]);
  const today = forecast[0];
  const footer: FooterLine[] = [
    { text: `${location.name} · ${weatherLabel(today.code)}, ${Math.round(today.high)}° / ${Math.round(today.low)}°`, tone: "primary" },
    {
      text: rainyDays.length
        ? `${today.precipitation >= RAIN_LIKELY_PERCENT ? "Rain likely today and" : "Rain likely"} ${rainyDays.slice(0, 3).map((day) => weekday(day.date)).join(", ")}`
        : `Warmest ${warmest === today ? "today" : weekday(warmest.date)} at ${Math.round(warmest.high)}°`,
      tone: "muted",
    },
  ];

  return {
    ok: true,
    fileLabel: `week-ahead-${location.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    render: (renderContext) => renderWeekAhead(rows(renderContext.palette), footer, renderContext),
  };
}

export const WEEK_AHEAD_SERVER_MODULE: TemplateServerModule = { generate };
