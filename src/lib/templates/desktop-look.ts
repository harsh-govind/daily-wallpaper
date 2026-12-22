import { DESKTOP_LOOKS } from "@/constants/templates/desktop-looks";
import { COMMON_FIELD_KEYS } from "@/constants/templates/shared/common-fields";
import { DESKTOP_LAYOUT } from "@/constants/wallpaper/desktop";
import type { DeviceKind } from "@/types/devices/device";
import type { OptionValues } from "@/types/templates/definition";

export function desktopLookQuery(slug: string): Record<string, string> {
  return Object.fromEntries(Object.entries(DESKTOP_LOOKS[slug] ?? {}).map(([key, value]) => [key, String(value)]));
}

export function withPhotoSize(values: OptionValues): OptionValues {
  const untouched = Number(values[COMMON_FIELD_KEYS.desktopSize]) === DESKTOP_LAYOUT.defaultSize;

  return values[COMMON_FIELD_KEYS.backdrop] === "photo" && values[COMMON_FIELD_KEYS.screen] === "desktop" && untouched
    ? { ...values, [COMMON_FIELD_KEYS.desktopSize]: DESKTOP_LAYOUT.photoSize }
    : values;
}

export function withScreen(slug: string, values: OptionValues, defaults: OptionValues, kind: DeviceKind): OptionValues {
  const look: OptionValues = DESKTOP_LOOKS[slug] ?? {};
  const next = { ...values, [COMMON_FIELD_KEYS.screen]: kind };

  if (kind === "desktop") {
    return values[COMMON_FIELD_KEYS.backdrop] === "solid" ? { ...next, ...look } : withPhotoSize(next);
  }

  return Object.entries(look).every(([key, value]) => values[key] === value)
    ? { ...next, ...Object.fromEntries(Object.keys(look).map((key) => [key, defaults[key]])) }
    : next;
}
