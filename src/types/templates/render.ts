import type { ReactNode } from "react";

import type { DeviceModel } from "@/types/devices/device";
import type { Backdrop } from "@/types/wallpaper/backdrop";
import type { OptionReader } from "@/lib/templates/options";
import type { Rect, ScreenRegions, WidgetPlacement } from "@/types/wallpaper/layout";

export type CellShape = "circle" | "rounded" | "square" | "diamond" | "ring";

export type TodayStyle = "ring" | "glow" | "none";

export type Palette = {
  background: string;
  empty: string;
  future: string;
  accent: string;
  levels: readonly [string, string, string, string, string];
  text: string;
  muted: string;
};

export type CellTone = "empty" | "future" | "accent" | "level" | "highlight" | "dim";

export type Cell = {
  key: string;
  tone: CellTone;
  level?: number;
  isToday?: boolean;
  color?: string;
  moonPhase?: number;
  label?: string;
  mirrorMoon?: boolean;
};

export type GridCell = Cell | null;

export type FooterTone = "primary" | "muted" | "accent";

export type FooterLine = {
  text: string;
  tone: FooterTone;
};

export type TemplateRenderContext = {
  device: DeviceModel;
  widgets: WidgetPlacement;
  regions: ScreenRegions;
  area: Rect;
  /** Computers get wide layouts; phones get tall ones. */
  landscape: boolean;
  scale: number;
  palette: Palette;
  backdrop: Backdrop;
  panel: Rect | null;
  shape: CellShape;
  todayStyle: TodayStyle;
  widthRatio: number;
  dotRatio: number;
  showFooter: boolean;
  fontFamily: string;
  serifFamily: string;
};

export type TemplateLoadContext = {
  todayKey: string;
  timeZone: string;
  sample: boolean;
};

export type TemplateRender = (context: TemplateRenderContext) => ReactNode;

export type TemplateResult =
  | { ok: true; render: TemplateRender; fileLabel?: string }
  | { ok: false; status: number; error: string };

export type TemplateServerModule = {
  generate: (options: OptionReader, context: TemplateLoadContext) => Promise<TemplateResult>;
};
