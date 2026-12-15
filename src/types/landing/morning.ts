import type { CSSProperties, ReactNode } from "react";

import type { IphoneModel } from "@/types/devices/iphone";

export type MorningSceneProps = {
  todayKey: string;
  timeZone: string;
};

export type MorningStepCopy = {
  time: string;
  body: string;
};

export type MorningPanelKind = "before" | "running" | "after";

export type MorningPanel = {
  kind: MorningPanelKind;
  time: string;
  steps: readonly number[];
};

export type MorningPush = "idle" | "play" | "end";

export type MorningDays = {
  fromKey: string;
  toKey: string;
  wipe: boolean;
  dayNumber: number;
};

export type MorningFrames = MorningDays & {
  fromSrc: string;
  toSrc: string;
  dateLabel: string;
  ring: MorningRingLayout;
};

export type MorningRingLayout = {
  origin: string;
  left: string;
  top: string;
  zoomSize: string;
  endSize: string;
  labelLeft: string;
  clip: string;
};

export type ClockColumn = {
  values: string[];
  positions: number[];
};

export type SceneStepState = {
  step: number;
  past: boolean;
};

export type MorningPhoneProps = {
  device: IphoneModel;
  label: string;
  size: "stage" | "panel";
  children: ReactNode;
};

export type MorningScreenChromeProps = {
  device: IphoneModel;
  dateLabel: string;
  clock: ReactNode;
};

export type MorningClockProps = {
  step: number;
};

export type ShortcutsBannerProps = {
  device: IphoneModel;
  shown: boolean;
};

export type PushRingProps = {
  ring: MorningRingLayout;
  dayNumber: number;
  device: IphoneModel;
};

export type StaticRingProps = {
  ring: MorningRingLayout;
};

export type MorningViewProps = {
  frames: MorningFrames;
  device: IphoneModel;
};

export type MorningStageProps = MorningSceneProps & {
  device: IphoneModel;
};

export type PushClipStyle = CSSProperties & {
  "--push-clip": string;
};
