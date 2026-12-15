import type { ReactNode } from "react";

import type { IphoneModel } from "@/types/devices/iphone";
import type { IntentKind, ParsedIntent } from "@/types/landing/intent";
import type { PalettePreset } from "@/types/wallpaper/palette";

export type HeroIntent = {
  kind: Exclude<IntentKind, "none">;
  slug: string;
  params: Record<string, string>;
  personal: boolean;
};

export type HeroRenderInput = {
  intent: HeroIntent;
  model: string;
  palette: string | null;
  timeZone: string;
};

export type LiveRenderStatus = "ready" | "loading" | "error";

export type LiveRenderRequest = {
  url: string;
  width: number;
  height: number;
  draft: boolean;
  attempt: number;
};

export type RenderFetchResult =
  | { ok: true; status: number; ms: number | null; objectUrl: string }
  | { ok: false; status: number | null; ms: number | null; error: string };

export type LiveRenderResult = {
  url: string;
  httpStatus: number | null;
  width: number;
  height: number;
  ms: number | null;
  error: string | null;
};

export type LiveRenderSnapshot = LiveRenderResult & {
  src: string;
  status: LiveRenderStatus;
};

export type LiveRenderState = LiveRenderSnapshot & {
  onImageLoad: (src: string) => void;
};

export type DeviceGuess = {
  model: IphoneModel;
  fallback: IphoneModel;
  guessed: boolean;
};

export type HalftoneLayer = {
  src: string;
  revealed: boolean;
};

export type HalftoneSwapProps = {
  src: string;
  sizes: string;
  priority?: boolean;
  onLoad?: (src: string) => void;
};

export type DeviceFrameProps = {
  device: IphoneModel;
  label: string;
  busy?: boolean;
  className?: string;
  children: ReactNode;
};

export type DeviceFrameStyle = {
  maxWidth: string;
  frame: { padding: string; borderRadius: string };
  screen: { aspectRatio: string; borderRadius: string };
};

export type RequestLineProps = {
  method: string;
  url: string;
  status: LiveRenderStatus;
  httpStatus: number | null;
  width: number;
  height: number;
  ms: number | null;
  error: string | null;
  className?: string;
};

export type RequestLineHistory = {
  current: string;
  previous: string | null;
};

export type RequestLinePart = {
  key: string;
  text: string;
  changed: boolean;
  separator: string;
};

export type PaletteDotsProps = {
  palettes: PalettePreset[];
  value: string;
  onChange: (palette: PalettePreset) => void;
  className?: string;
};

export type IntentFieldProps = {
  value: string;
  intent: ParsedIntent;
  pendingSubmit: boolean;
  error: string | null;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onExample: (value: string) => void;
};

export type HeroStudioProps = {
  todayKey: string;
  timeZone: string;
  templateCount: number;
  ribbon?: ReactNode;
};

export type HeroFactsProps = {
  intent: HeroIntent;
  device: DeviceGuess;
  palette: string;
  onPalette: (palette: PalettePreset) => void;
  customizeHref: string;
};

export type HeroCtaProps = {
  href: string;
  shareToken: string | null;
  shareLabel: string;
  todayKey: string;
};

export type ClientToday = {
  todayKey: string;
  timeZone: string;
  locale: string | undefined;
};

export type PrimaryCtaProps = {
  href: string;
  className?: string;
  onCopied?: () => void;
};
