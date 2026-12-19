import type { DesktopPosition, DesktopPositionOption } from "@/types/wallpaper/layout";

export const DESKTOP_LAYOUT = {
  virtualWidthPt: 393,
  columnAspect: 0.82,
  edgeMarginPt: 72,
  verticalPaddingPt: 36,
  defaultSize: 88,
  minSize: 50,
  maxSize: 100,
} as const;

export const DEFAULT_DESKTOP_POSITION: DesktopPosition = "center";

export const DESKTOP_POSITIONS: DesktopPositionOption[] = [
  { id: "left", label: "Left" },
  { id: "center", label: "Center" },
  { id: "right", label: "Right" },
];

export const DESKTOP_THUMBNAIL_WIDTH = 640;
