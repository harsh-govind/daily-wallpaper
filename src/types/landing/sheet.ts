import type { CSSProperties, ReactNode } from "react";

import type { DesktopModel } from "@/types/devices/desktop";
import type { TemplateDefinition } from "@/types/templates/definition";

export type SheetNavItem = {
  label: string;
  href: string;
};

export type SheetStat = {
  value: string;
  title: string;
  signal?: boolean;
};

export type SheetDay = {
  key: string;
  day: number;
  weekday: string;
  weekdayShort: string;
  month: string;
  year: number;
  dayOfYear: number;
  daysInYear: number;
  percent: number;
  stamp: string;
  longDate: string;
};

export type SheetSheets = {
  today: SheetDay;
  yesterday: SheetDay;
  tomorrow: SheetDay;
};

export type SheetCard = {
  slug: string;
  name: string;
  href: string;
  image: string;
  needs: string;
};

export type SheetDayProps = {
  sheets: SheetSheets;
};

export type SheetHeaderProps = {
  today: SheetDay;
};

export type SheetPhoneProps = {
  today: SheetDay;
  yesterday: SheetDay;
};

export type SheetTemplatesProps = {
  todayKey: string;
};

export type SheetDesktopScreenProps = {
  device: DesktopModel;
  imageUrl: string;
  label: string;
};

export type SheetCardsInput = {
  definitions: readonly TemplateDefinition[];
  slugs: readonly string[];
  todayKey: string;
};

export type PrimaryCtaProps = {
  href: string;
  className?: string;
  onCopied?: () => void;
};

export type StackSheetProps = {
  index: number;
  last?: boolean;
  className?: string;
  children: ReactNode;
};

export type StackStyle = CSSProperties & Record<`--${string}`, string | number>;
