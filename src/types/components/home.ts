import type { WithChildren } from "@/types/components/common";
import type { IphoneModel } from "@/types/devices/iphone";
import type { WidgetPlacement } from "@/types/wallpaper/layout";

export type FormFieldProps = WithChildren & {
  label: string;
  htmlFor?: string;
  hint?: string;
};

export type UsernameFieldProps = {
  value: string;
  onChange: (value: string) => void;
};

export type DeviceSelectProps = {
  value: string;
  onChange: (modelId: string) => void;
};

export type ThemePickerProps = {
  value: string;
  onChange: (themeId: string) => void;
};

export type WidgetPlacementPickerProps = {
  value: WidgetPlacement;
  onChange: (placement: WidgetPlacement) => void;
};

export type PhonePreviewProps = {
  device: IphoneModel;
  widgets: WidgetPlacement;
  imageUrl: string | null;
  loading: boolean;
  showOverlay: boolean;
};

export type LockScreenOverlayProps = {
  device: IphoneModel;
  widgets: WidgetPlacement;
};
