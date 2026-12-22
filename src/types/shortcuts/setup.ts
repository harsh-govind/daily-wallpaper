export type ShortcutVersion = "v1" | "v2";

export type IosGeneration = "current" | "earlier";

export type SetupMethod = "shortcut" | "describe";

export type PhoneSetupFlow = SetupMethod | "earlier";

export type PhoneSetupActionKind = "install" | "run" | "open" | "describe" | "automate";

export type PhoneSetupStep = {
  title: string;
  body: string;
  action?: { kind: PhoneSetupActionKind; label: string };
};

export type DeviceLink = {
  key: string;
  activeWallpaperId: string | null;
  activeDesktopWallpaperId: string | null;
};

export type ShortcutSetupConfig = {
  origin: string;
  device: DeviceLink | null;
};

export type DeviceLinkResponse = {
  deviceKey?: string;
  error?: string;
};
