import { PATTERN_STYLES } from "@/constants/templates/daily-pattern/pattern";
import { BACKDROP_STYLES } from "@/constants/wallpaper/backdrop";
import type { PatternStyle } from "@/types/templates/pattern";
import { DEFAULT_DESKTOP_POSITION, DESKTOP_POSITIONS } from "@/constants/wallpaper/desktop";
import { DEFAULT_WIDGET_PLACEMENT } from "@/constants/wallpaper/widgets";
import type { BackdropStyle } from "@/types/wallpaper/backdrop";
import type { DesktopPosition, WidgetPlacement } from "@/types/wallpaper/layout";
import type { CellShape, TodayStyle } from "@/types/templates/render";

export function isWidgetPlacement(value: unknown): value is WidgetPlacement {
  return value === "top" || value === "none" || value === "bottom";
}

export function parseWidgetPlacement(value: string | null | undefined): WidgetPlacement {
  return isWidgetPlacement(value) ? value : DEFAULT_WIDGET_PLACEMENT;
}

export function parseDesktopPosition(value: string | null | undefined): DesktopPosition {
  return DESKTOP_POSITIONS.find((option) => option.id === value)?.id ?? DEFAULT_DESKTOP_POSITION;
}

const CELL_SHAPES: CellShape[] = ["circle", "rounded", "square", "diamond", "ring"];
const TODAY_STYLES: TodayStyle[] = ["ring", "glow", "none"];

export function parseCellShape(value: string): CellShape {
  return CELL_SHAPES.find((shape) => shape === value) ?? "circle";
}

export function parseTodayStyle(value: string): TodayStyle {
  return TODAY_STYLES.find((style) => style === value) ?? "ring";
}

export function parseBackdropStyle(value: string): BackdropStyle {
  return BACKDROP_STYLES.find((style) => style === value) ?? "solid";
}

export function parsePatternStyle(value: string): PatternStyle {
  return PATTERN_STYLES.find((style) => style === value) ?? "truchet";
}
