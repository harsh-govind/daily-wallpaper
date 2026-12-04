import type { GeoLocation } from "@/types/templates/sources";

export const SAMPLE_LOCATIONS: Record<string, GeoLocation> = {
  Reykjavik: { name: "Reykjavík", latitude: 64.1466, longitude: -21.9426, timeZone: "Atlantic/Reykjavik" },
  Berlin: { name: "Berlin", latitude: 52.52, longitude: 13.405, timeZone: "Europe/Berlin" },
};
