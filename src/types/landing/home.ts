import type { ReactNode } from "react";

import type { DesktopModel } from "@/types/devices/desktop";
import type { DeviceKind } from "@/types/devices/device";

export type LandingDeviceValue = {
  kind: DeviceKind;
  setKind: (kind: DeviceKind) => void;
  defaultKind: DeviceKind;
};

export type LandingDeviceProviderProps = {
  initial: DeviceKind;
  children: ReactNode;
};

export type HeroDayId = "yesterday" | "today" | "tomorrow";

export type HeroDay = {
  id: HeroDayId;
  label: string;
  key: string;
  longDate: string;
};

export type HeroDemoProps = {
  days: HeroDay[];
  countdown: Record<string, string>;
};

export type HeroSceneProps = Pick<HeroDemoProps, "countdown"> & {
  day: HeroDay;
};

export type HeroSectionProps = {
  todayKey: string;
};

export type DevicesSectionProps = {
  todayKey: string;
};

export type DesktopSampleProps = {
  device: DesktopModel;
  imageUrl: string;
  label: string;
};
