import { OPEN_METEO_FORECAST_URL, SOURCE_TIMEOUT_MS, SOURCE_USER_AGENT } from "@/constants/templates/sources/api";
import type { DailyForecast, GeoLocation } from "@/types/templates/sources";

type ForecastPayload = {
  daily?: {
    time?: unknown;
    temperature_2m_max?: unknown;
    temperature_2m_min?: unknown;
    precipitation_probability_max?: unknown;
    weather_code?: unknown;
  };
};

function numberAt(values: unknown, index: number) {
  return Array.isArray(values) && typeof values[index] === "number" ? values[index] : null;
}

export async function fetchDailyForecast(
  location: GeoLocation,
  days: number,
  unit: "celsius" | "fahrenheit",
): Promise<DailyForecast[] | null> {
  const params = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    daily: "temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code",
    timezone: location.timeZone,
    temperature_unit: unit,
    forecast_days: String(days),
  });
  const response = await fetch(`${OPEN_METEO_FORECAST_URL}?${params}`, {
    headers: { "User-Agent": SOURCE_USER_AGENT },
    next: { revalidate: 3_600 },
    signal: AbortSignal.timeout(SOURCE_TIMEOUT_MS),
  }).catch(() => null);

  if (!response?.ok) {
    return null;
  }

  const payload: ForecastPayload | null = await response.json().catch(() => null);
  const daily = payload?.daily;

  if (!daily || !Array.isArray(daily.time)) {
    return null;
  }

  return daily.time.flatMap((date: unknown, index) => {
    const high = numberAt(daily.temperature_2m_max, index);
    const low = numberAt(daily.temperature_2m_min, index);

    if (typeof date !== "string" || high === null || low === null) {
      return [];
    }

    return [
      {
        date,
        high,
        low,
        precipitation: numberAt(daily.precipitation_probability_max, index) ?? 0,
        code: numberAt(daily.weather_code, index) ?? 0,
      },
    ];
  });
}
