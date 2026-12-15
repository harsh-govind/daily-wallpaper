import type { CSSProperties, ReactNode } from "react";

export type SignLines = {
  line1: string;
  line2: string;
};

export type SignCharacter = {
  key: string;
  char: string;
  rank: number | null;
};

export type SignState = {
  text: string;
  settled: boolean;
  characters: SignCharacter[][];
};

export type SignStyle = CSSProperties & {
  "--sign-em": number;
};

export type SignCharacterStyle = CSSProperties & {
  "--i": number;
};

export type TodaySignProps = {
  todayKey: string;
  timeZone: string;
  override?: SignLines | null;
  className?: string;
};

export type WeekDotState = "past" | "today" | "future";

export type WeekMarkProps = {
  todayKey: string;
  className?: string;
};

export type LandingHeaderProps = {
  todayKey: string;
  className?: string;
};

export type RibbonLayout = {
  year: number;
  offset: number;
  days: number;
  columns: number;
  todayIndex: number;
};

export type RibbonCell = {
  column: number;
  row: number;
};

export type RibbonDot = RibbonCell & {
  index: number;
  cx: number;
  cy: number;
};

export type RibbonKeySteps = Record<"ArrowLeft" | "ArrowRight" | "ArrowUp" | "ArrowDown", number>;

export type YearRibbonProps = {
  todayKey: string;
  className?: string;
};

export type YearRibbonReadoutProps = {
  layout: RibbonLayout;
  children: ReactNode;
};
