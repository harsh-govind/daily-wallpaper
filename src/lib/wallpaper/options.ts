import { BACKDROP_STYLES } from "@/constants/wallpaper/backdrop";
import { DEFAULT_WIDGET_PLACEMENT } from "@/constants/wallpaper/widgets";
import type { BackdropStyle } from "@/types/wallpaper/backdrop";
import type { WidgetPlacement } from "@/types/wallpaper/layout";
import type { CellShape, TodayStyle } from "@/types/templates/render";

export function isWidgetPlacement(value: unknown): value is WidgetPlacement {
  return value === "top" || value === "none" || value === "bottom";
}

export function parseWidgetPlacement(value: string | null | undefined): WidgetPlacement {
  return isWidgetPlacement(value) ? value : DEFAULT_WIDGET_PLACEMENT;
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
