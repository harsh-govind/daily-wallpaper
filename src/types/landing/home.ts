import type { DesktopModel } from "@/types/devices/desktop";

export type HeroDayId = "yesterday" | "today" | "tomorrow";

export type HeroDay = {
  id: HeroDayId;
  label: string;
  key: string;
  longDate: string;
};

export type HeroDemoProps = {
  days: HeroDay[];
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

export type PrimaryCtaProps = {
  href: string;
};
