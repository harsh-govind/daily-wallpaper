import type { DeviceModel } from "@/types/devices/device";
import type { WidgetPlacement } from "@/types/wallpaper/layout";

export type StudioStatus = "idle" | "loading" | "error";

export type RenderedWallpaper = {
  url: string;
  blob: Blob;
  fileName: string;
  device: DeviceModel;
  widgets: WidgetPlacement;
};

export type TemplateApiError = {
  error?: string;
};

export type FieldGroupEntry<F> = {
  title: string;
  fields: F[];
};
