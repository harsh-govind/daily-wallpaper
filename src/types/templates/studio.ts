import type { STUDIO_TABS } from "@/constants/templates/studio";
import type { DeviceModel } from "@/types/devices/device";
import type { TemplateField } from "@/types/templates/definition";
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

export type StudioTab = (typeof STUDIO_TABS)[number]["id"];

export type StudioGroups = Record<"content" | "background" | "colors" | "dots" | "device", FieldGroupEntry<TemplateField>[]>;
