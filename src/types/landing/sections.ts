import type { CSSProperties } from "react";

import type { LandingQuestion } from "@/types/landing/content";

export type TodayWallProps = {
  todayKey: string;
};

export type WallColumns = {
  base: number;
  sm: number;
  lg: number;
};

export type WallSpanStyle = CSSProperties & Record<`--${string}`, number>;

export type ShortcutActionsProps = {
  todayKey: string;
  timeZone: string;
};

export type ShortcutBlock = {
  id: "trigger" | "fetch" | "set";
  title: string;
  tokens: readonly string[];
  monoTokens?: boolean;
};

export type ShortcutRunnerProps = {
  sampleUrl: string;
};

export type ShortcutRunPhase = "idle" | "running" | "done" | "failed";

export type ShortcutRunResult = {
  status: number;
  type: string;
  width: number;
  height: number;
  bytes: number;
  ms: number | null;
  imageUrl: string;
};

export type ShortcutRunState = {
  phase: ShortcutRunPhase;
  done: number;
  result: ShortcutRunResult | null;
};

export type ShortcutTickState = "pending" | "active" | "done" | "failed";

export type ShortcutTickProps = {
  state: ShortcutTickState;
};

export type SetupPanelProps = {
  installUrl: string;
};

export type SetupActionsProps = {
  installUrl: string;
};

export type SetupOptionProps = {
  installUrl: string;
  className?: string;
};

export type PlainAnswersProps = {
  questions?: LandingQuestion[];
};

export type SignOffProps = {
  todayKey: string;
  timeZone: string;
};

export type NextRefreshProps = {
  serverMinute: number;
  timeZone: string;
  className?: string;
};

export type CountdownStyle = CSSProperties & {
  "--count-em": number;
};

export type CopyLineButtonProps = {
  text: string;
  label: string;
  className?: string;
};

export type TodaysColourProps = {
  hue: number;
  className?: string;
};

