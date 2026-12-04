import { LOCATION_FIELD_KEYS } from "@/constants/templates/shared/locations";
import { TEMPERATURE_FIELD_KEYS } from "@/constants/templates/temperature/definition";
import { FORECAST_DAYS } from "@/constants/templates/temperature/scale";
import type { OptionReader } from "@/lib/templates/options";
import { sampleTemperatures, stripeColor, temperatureBucket } from "@/lib/templates/temperature";
import { addDays, eachDateKeyOfYear, formatHumanDate, yearOfDateKey } from "@/lib/utils/date";
import { renderDays } from "@/services/templates/shared/views/grid-views";
import { fetchDailyTemperatures } from "@/services/templates/sources/open-meteo";
import { resolveLocation } from "@/services/templates/sources/resolve-location";
import type { DayEntry } from "@/types/templates/days";
import type {
  FooterLine,
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const location = await resolveLocation(options.string(LOCATION_FIELD_KEYS.city), context);

  if (!location) {
    return { ok: false, status: 404, error: "Couldn't find that city. Try a larger nearby city." };
  }

  const fahrenheit = options.string(TEMPERATURE_FIELD_KEYS.unit) === "fahrenheit";
  const forecast = options.boolean(TEMPERATURE_FIELD_KEYS.forecast);
  const lastShown = forecast ? addDays(context.todayKey, FORECAST_DAYS) : context.todayKey;
  const dates = eachDateKeyOfYear(yearOfDateKey(context.todayKey));
  const temperatures = context.sample
    ? sampleTemperatures(dates.filter((date) => date <= lastShown), fahrenheit)
    : await fetchDailyTemperatures(
        location,
        dates[0],
        context.todayKey,
        forecast ? FORECAST_DAYS : 1,
        fahrenheit ? "fahrenheit" : "celsius",
      );

  if (!temperatures) {
    return { ok: false, status: 502, error: "The weather service didn't answer. Try again in a minute." };
  }

  const values = [...temperatures.entries()].filter(([date]) => date <= lastShown && date >= dates[0]);
  const numbers = values.map(([, value]) => value);
  const min = Math.min(...numbers);
  const max = Math.max(...numbers);
  const useStripes = options.string(TEMPERATURE_FIELD_KEYS.colors) !== "palette";
  const days: DayEntry[] = dates.map((date) => {
    const value = temperatures.get(date);
    const isForecast = date > context.todayKey;

    if (value === undefined || date > lastShown) {
      return { date, cell: { key: date, tone: "empty", isToday: date === context.todayKey } };
    }

    return {
      date,
      cell: useStripes
        ? { key: date, tone: "level", color: stripeColor(value, min, max), isToday: date === context.todayKey }
        : {
            key: date,
            tone: isForecast ? "future" : "level",
            level: 1 + temperatureBucket(value, min, max, 4),
            isToday: date === context.todayKey,
          },
    };
  });
  const symbol = fahrenheit ? "°F" : "°C";
  const pastValues = values.filter(([date]) => date <= context.todayKey);
  const warmest = pastValues.reduce<[string, number] | null>(
    (best, entry) => (!best || entry[1] > best[1] ? entry : best),
    null,
  );
  const todayValue = temperatures.get(context.todayKey);
  const footer: FooterLine[] = [
    {
      text:
        todayValue === undefined
          ? location.name
          : `${Math.round(todayValue)}${symbol} today in ${location.name}`,
      tone: "primary",
    },
    {
      text: warmest
        ? `Warmest so far: ${Math.round(warmest[1])}${symbol} on ${formatHumanDate(warmest[0]).replace(/, \d{4}$/, "")}`
        : "",
      tone: "muted",
    },
  ].filter((line): line is FooterLine => Boolean(line.text));
  const layout = options.string(TEMPERATURE_FIELD_KEYS.layout) === "months" ? "months" : "flow";

  return {
    ok: true,
    fileLabel: `temperature-${location.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    render: (renderContext) => renderDays(days, layout, 1, footer, renderContext),
  };
}

export const TEMPERATURE_SERVER_MODULE: TemplateServerModule = { generate };
