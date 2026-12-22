import { DESKTOP_LOOKS } from "@/constants/templates/desktop-looks";
import { COMMON_FIELD_KEYS } from "@/constants/templates/shared/common-fields";
import type { DeviceKind } from "@/types/devices/device";
import type { OptionValues } from "@/types/templates/definition";

export function desktopLookQuery(slug: string): Record<string, string> {
  return Object.fromEntries(Object.entries(DESKTOP_LOOKS[slug] ?? {}).map(([key, value]) => [key, String(value)]));
}

/**
 * Switches the screen. A plain background gets the template's desktop look on a computer and goes back
 * to plain on an iPhone. Any background someone picked themselves is left alone.
 */
export function withScreen(slug: string, values: OptionValues, defaults: OptionValues, kind: DeviceKind): OptionValues {
  const look: OptionValues = DESKTOP_LOOKS[slug] ?? {};
  const next = { ...values, [COMMON_FIELD_KEYS.screen]: kind };

  if (kind === "desktop") {
    return values[COMMON_FIELD_KEYS.backdrop] === "solid" ? { ...next, ...look } : next;
  }

  return Object.entries(look).every(([key, value]) => values[key] === value)
    ? { ...next, ...Object.fromEntries(Object.keys(look).map((key) => [key, defaults[key]])) }
    : next;
}
