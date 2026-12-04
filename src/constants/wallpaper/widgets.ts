import type { WidgetPlacement, WidgetPlacementOption } from "@/types/wallpaper/layout";

export const DEFAULT_WIDGET_PLACEMENT: WidgetPlacement = "top";

export const WIDGET_PLACEMENTS: WidgetPlacementOption[] = [
  { id: "top", label: "Under clock" },
  { id: "none", label: "No widgets" },
  { id: "bottom", label: "Bottom (iOS 26)" },
];
