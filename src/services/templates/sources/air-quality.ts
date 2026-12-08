import { OPEN_METEO_AIR_QUALITY_URL, SOURCE_TIMEOUT_MS, SOURCE_USER_AGENT } from "@/constants/templates/sources/api";
import type { GeoLocation, HourlyValue } from "@/types/templates/sources";

type AirQualityPayload = {
  hourly?: Record<string, unknown>;
};

export async function fetchHourlyAirQuality(
  location: GeoLocation,
  index: "us_aqi" | "european_aqi",
  days: number,
): Promise<HourlyValue[] | null> {
  const params = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    hourly: index,
    timezone: location.timeZone,
    forecast_days: String(days),
  });
  const response = await fetch(`${OPEN_METEO_AIR_QUALITY_URL}?${params}`, {
    headers: { "User-Agent": SOURCE_USER_AGENT },
    next: { revalidate: 3_600 },
    signal: AbortSignal.timeout(SOURCE_TIMEOUT_MS),
  }).catch(() => null);

  if (!response?.ok) {
    return null;
  }

  const payload: AirQualityPayload | null = await response.json().catch(() => null);
  const times = payload?.hourly?.time;
  const values = payload?.hourly?.[index];

  if (!Array.isArray(times) || !Array.isArray(values)) {
    return null;
  }

  return times.flatMap((time: unknown, position) => {
    const value: unknown = values[position];
    return typeof time === "string" && typeof value === "number" ? [{ time, value }] : [];
  });
}
