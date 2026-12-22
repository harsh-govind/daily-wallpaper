import type { DesktopPosition, DesktopPositionOption } from "@/types/wallpaper/layout";

export const DESKTOP_LAYOUT = {
  /** Height of the content area in template points. Everything else scales from it. */
  virtualHeightPt: 410,
  /** Width of the content area against its height. Pinned to a side, it leaves room for desktop icons. */
  aspect: { center: 1.9, left: 1.4, right: 1.4 },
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

export const DEVICE_TOGGLE_LABEL = "Preview on";

export const DESKTOP_THUMBNAIL_WIDTH = 640;

export const DESKTOP_PREVIEW_CHROME_PT = {
  menuFontSize: 13,
  menuInset: 16,
  menuGap: 18,
  dockHeight: 62,
  dockBottom: 6,
  dockPadding: 6,
  dockIcon: 50,
  dockIcons: 9,
} as const;

export const DESKTOP_MENU_ITEMS = ["Finder", "File", "Edit", "View", "Go", "Window"] as const;
