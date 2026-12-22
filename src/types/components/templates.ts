import type { ShortcutSetupConfig } from "@/types/shortcuts/setup";
import type { WithChildren } from "@/types/components/common";
import type { DesktopModel } from "@/types/devices/desktop";
import type { DeviceModel } from "@/types/devices/device";
import type { IphoneModel } from "@/types/devices/iphone";
import type {
  ColorField,
  DateField,
  NumberField,
  OptionValue,
  SelectField,
  TemplateDefinition,
  TemplateField,
  TextAreaField,
  TextField,
  ToggleField,
} from "@/types/templates/definition";
import type { WidgetPlacement } from "@/types/wallpaper/layout";
import type { SavedWallpaperRecord } from "@/types/wallpapers/saved";
import type { UserPreferences } from "@/types/profile/profile";
import type { StylePreset } from "@/types/templates/preset";

export type FormFieldProps = WithChildren & {
  label: string;
  htmlFor?: string;
  hint?: string;
};

export type FieldControlProps<F extends TemplateField = TemplateField, V extends OptionValue = OptionValue> = {
  field: F;
  value: V;
  onChange: (value: OptionValue) => void;
};

export type SelectControlProps = FieldControlProps<SelectField, string>;

export type TextControlProps = FieldControlProps<TextField, string>;

export type TextAreaControlProps = FieldControlProps<TextAreaField, string>;

export type NumberControlProps = FieldControlProps<NumberField, number>;

export type DateControlProps = FieldControlProps<DateField, string>;

export type ToggleControlProps = FieldControlProps<ToggleField, boolean>;

export type ColorControlProps = FieldControlProps<ColorField, string>;

export type FieldGroupProps = WithChildren & {
  title: string;
  number: string;
};

export type TemplateCardProps = {
  template: TemplateDefinition;
};

export type TemplateStudioProps = {
  slug: string;
  setup: ShortcutSetupConfig;
  saved?: SavedWallpaperRecord;
  preferences?: UserPreferences | null;
};

export type TemplatePageProps = {
  params: Promise<{ slug: string }>;
};

export type PhonePreviewProps = {
  device: IphoneModel;
  widgets: WidgetPlacement;
  imageUrl: string | null;
  loading: boolean;
  showOverlay: boolean;
  placeholder: string;
};

export type ScreenPreviewProps = Omit<PhonePreviewProps, "device"> & {
  device: DeviceModel;
};

export type DesktopPreviewProps = Omit<PhonePreviewProps, "device" | "widgets"> & {
  device: DesktopModel;
};

export type DesktopOverlayProps = {
  device: DesktopModel;
};

export type LockScreenOverlayProps = {
  device: IphoneModel;
  widgets: WidgetPlacement;
};

export type ExportPanelProps = {
  canDownload: boolean;
  onDownload: () => void;
  canCopy: boolean;
  onCopyUrl: () => Promise<string>;
  onSetUpPhone: () => void;
  settingUpPhone: boolean;
  onDesktop: boolean;
  linkNote: string;
  requiresSignIn: boolean;
};

export type PresetStripProps = {
  activeId: string | null;
  onApply: (preset: StylePreset) => void;
};

export type TemplateGridProps = {
  templates: TemplateDefinition[];
};

export type GallerySectionProps = {
  id: string;
  title: string;
  templates: TemplateDefinition[];
};
