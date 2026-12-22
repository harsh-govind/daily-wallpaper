import { TEMPLATE_QUERY_KEYS } from "@/constants/templates/shared/api";
import { deviceKindOf } from "@/lib/devices/screen";
import type { SavedOptions } from "@/types/wallpapers/saved";

export function savedOptionsFromQuery(query: string): SavedOptions {
  const params = new URLSearchParams(query);
  params.delete(TEMPLATE_QUERY_KEYS.timeZone);
  return Object.fromEntries(params);
}

export function savedOptionsToParams(options: SavedOptions, timeZone: string) {
  const params = new URLSearchParams(options);
  params.set(TEMPLATE_QUERY_KEYS.timeZone, timeZone);
  return params;
}

export function savedOptionsKey(options: SavedOptions) {
  return JSON.stringify(Object.entries(options).sort(([a], [b]) => a.localeCompare(b)));
}

export function savedDeviceKind(options: unknown) {
  return deviceKindOf(options && typeof options === "object" ? (options as SavedOptions) : {});
}
