import { COMMON_FIELD_KEYS, DEFAULT_DEVICE_KIND } from "@/constants/templates/shared/common-fields";
import { desktopThumbnail, findDesktopModel } from "@/lib/devices/desktop";
import { findIphoneModel } from "@/lib/devices/iphone";
import { getDesktopRegions, getLockScreenRegions } from "@/lib/wallpaper/layout";
import { parseDesktopPosition, parseWidgetPlacement } from "@/lib/wallpaper/options";
import type { DesktopModel } from "@/types/devices/desktop";
import type { DeviceKind, DeviceModel } from "@/types/devices/device";
import type { IphoneModel } from "@/types/devices/iphone";
import type { OptionValues } from "@/types/templates/definition";
import type { ScreenRegions } from "@/types/wallpaper/layout";

export function parseDeviceKind(value: unknown): DeviceKind {
  return value === "desktop" || value === "iphone" ? value : DEFAULT_DEVICE_KIND;
}

export function isDesktop(device: DeviceModel): device is DesktopModel {
  return device.kind === "desktop";
}

export function isIphone(device: DeviceModel): device is IphoneModel {
  return device.kind === "iphone";
}

export function deviceKindOf(values: OptionValues | Record<string, unknown>): DeviceKind {
  return parseDeviceKind(values[COMMON_FIELD_KEYS.screen]);
}

export function findDevice(values: OptionValues | Record<string, unknown>): DeviceModel | null {
  return deviceKindOf(values) === "desktop"
    ? findDesktopModel(stringValue(values[COMMON_FIELD_KEYS.display]))
    : findIphoneModel(stringValue(values[COMMON_FIELD_KEYS.model]));
}

export function screenRegions(device: DeviceModel, values: OptionValues | Record<string, unknown>): ScreenRegions {
  if (isDesktop(device)) {
    return getDesktopRegions(
      device,
      parseDesktopPosition(stringValue(values[COMMON_FIELD_KEYS.desktopPosition])),
      Number(values[COMMON_FIELD_KEYS.desktopSize]) || undefined,
    );
  }

  return getLockScreenRegions(device, parseWidgetPlacement(stringValue(values[COMMON_FIELD_KEYS.widgets])));
}

export function thumbnailDevice<T extends DeviceModel>(device: T): T {
  return isDesktop(device)
    ? (desktopThumbnail(device) as DeviceModel as T)
    : { ...device, pxWidth: device.ptWidth, pxHeight: device.ptHeight };
}

function stringValue(value: unknown) {
  return value === undefined || value === null ? null : String(value);
}
