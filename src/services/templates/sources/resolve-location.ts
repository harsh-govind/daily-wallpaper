import { SAMPLE_LOCATIONS } from "@/constants/templates/shared/sample-locations";
import { geocodeCity } from "@/services/templates/sources/geocoding";
import type { TemplateLoadContext } from "@/types/templates/render";
import type { GeoLocation } from "@/types/templates/sources";

export async function resolveLocation(city: string, context: TemplateLoadContext): Promise<GeoLocation | null> {
  const sample = SAMPLE_LOCATIONS[city];

  if (sample && context.sample) {
    return sample;
  }

  return context.sample ? null : geocodeCity(city);
}
