import type { ScreenClass } from "@/types/devices/iphone";

export type DeviceKind = "iphone" | "desktop";

export type DeviceModel = ScreenClass & {
  id: string;
  label: string;
  kind: DeviceKind;
};
