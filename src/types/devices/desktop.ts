import type { DeviceModel } from "@/types/devices/device";

export type DesktopGroup = "MacBook" | "iMac and displays" | "Monitors";

export type DesktopModel = DeviceModel & {
  kind: "desktop";
  group: DesktopGroup;
};
