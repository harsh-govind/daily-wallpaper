import { OPEN_METEO_GEOCODING_URL, SOURCE_TIMEOUT_MS, SOURCE_USER_AGENT } from "@/constants/templates/sources/api";
import type { GeoLocation } from "@/types/templates/sources";

type GeocodingResult = {
  name: string;
  latitude: number;
  longitude: number;
  timezone?: string;
  country?: string;
};

export async function geocodeCity(query: string): Promise<GeoLocation | null> {
  const params = new URLSearchParams({ name: query, count: "1", language: "en", format: "json" });
  const response = await fetch(`${OPEN_METEO_GEOCODING_URL}?${params}`, {
    headers: { "User-Agent": SOURCE_USER_AGENT },
    next: { revalidate: 86_400 },
    signal: AbortSignal.timeout(SOURCE_TIMEOUT_MS),
  }).catch(() => null);

  if (!response?.ok) {
    return null;
  }

  const payload = await response.json().catch(() => null);
  const result: GeocodingResult | undefined = payload?.results?.[0];

  if (!result) {
    return null;
  }

  return {
    name: result.country ? `${result.name}, ${result.country}` : result.name,
    latitude: result.latitude,
    longitude: result.longitude,
    timeZone: result.timezone ?? "UTC",
  };
}
