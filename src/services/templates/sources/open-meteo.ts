import {
  OPEN_METEO_ARCHIVE_URL,
  OPEN_METEO_FORECAST_URL,
  SOURCE_TIMEOUT_MS,
  SOURCE_USER_AGENT,
} from "@/constants/templates/sources/api";
import { addDays } from "@/lib/utils/date";
import type { DailyTemperature, GeoLocation } from "@/types/templates/sources";

const ARCHIVE_LAG_DAYS = 6;

async function fetchDaily(url: string, params: Record<string, string>): Promise<DailyTemperature | null> {
  const response = await fetch(`${url}?${new URLSearchParams(params)}`, {
    headers: { "User-Agent": SOURCE_USER_AGENT },
    next: { revalidate: 3_600 },
    signal: AbortSignal.timeout(SOURCE_TIMEOUT_MS),
  }).catch(() => null);

  if (!response?.ok) {
    return null;
  }

  const payload = await response.json().catch(() => null);
  const dates: unknown = payload?.daily?.time;
  const values: unknown = payload?.daily?.temperature_2m_mean;

  if (!Array.isArray(dates) || !Array.isArray(values)) {
    return null;
  }

  return new Map(
    dates.flatMap((date: string, index) =>
      typeof values[index] === "number" ? [[date, values[index] as number] as const] : [],
    ),
  );
}

export async function fetchDailyTemperatures(
  location: GeoLocation,
  start: string,
  todayKey: string,
  forecastDays: number,
  unit: "celsius" | "fahrenheit",
): Promise<DailyTemperature | null> {
  const common = {
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    daily: "temperature_2m_mean",
    timezone: location.timeZone,
    temperature_unit: unit,
  };
  const archiveEnd = addDays(todayKey, -ARCHIVE_LAG_DAYS);
  const [archive, recent] = await Promise.all([
    start <= archiveEnd
      ? fetchDaily(OPEN_METEO_ARCHIVE_URL, { ...common, start_date: start, end_date: archiveEnd })
      : Promise.resolve(new Map<string, number>()),
    fetchDaily(OPEN_METEO_FORECAST_URL, {
      ...common,
      past_days: String(ARCHIVE_LAG_DAYS + 2),
      forecast_days: String(Math.max(1, forecastDays)),
    }),
  ]);

  if (!archive && !recent) {
    return null;
  }

  return new Map([...(archive ?? []), ...(recent ?? [])]);
}
