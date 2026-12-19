import type { DESKTOP_PLATFORMS } from "@/constants/shortcuts/desktop";

export type DesktopPlatform = (typeof DESKTOP_PLATFORMS)[number];

export type DesktopInstallRouteContext = {
  params: Promise<{ key: string; os: string }>;
};

export type DesktopCommands = {
  install: string;
  uninstall: string;
};
