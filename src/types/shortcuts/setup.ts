import type { SETUP_STEPS } from "@/constants/shortcuts/setup";

export type DeviceLink = {
  key: string;
  activeWallpaperId: string | null;
  activeDesktopWallpaperId: string | null;
};

export type ShortcutSetupConfig = {
  origin: string;
  installUrl: string;
  device: DeviceLink | null;
};

export type ShortcutSetupLinks = {
  install: string;
  personal: string;
  phone: string;
  run: string;
  automate: string;
};

export type SetupStep = (typeof SETUP_STEPS)[number];

export type SetupLinkKey = "phone" | "run" | "automate";

export type DeviceLinkResponse = {
  deviceKey?: string;
  error?: string;
};
