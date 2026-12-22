import type { ShortcutSetupConfig } from "@/types/shortcuts/setup";
import type { WithChildren } from "@/types/components/common";
import type { DesktopModel } from "@/types/devices/desktop";
import type { GalleryCategory } from "@/types/templates/gallery";
import type { DeviceKind, DeviceModel } from "@/types/devices/device";
import type { IphoneModel } from "@/types/devices/iphone";
import type {
  ColorField,
  DateField,
  NumberField,
  OptionValue,
  OptionValues,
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
import type { FieldGroupEntry } from "@/types/templates/studio";
import type { StylePreset } from "@/types/templates/preset";

export type FormFieldProps = WithChildren & {
  label: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  labelId?: string;
};

export type FieldControlProps<F extends TemplateField = TemplateField, V extends OptionValue = OptionValue> = {
  field: F;
  value: V;
  onChange: (value: OptionValue) => void;
  error?: string;
};

export type SelectControlProps = FieldControlProps<SelectField, string>;

export type TextControlProps = FieldControlProps<TextField, string>;

export type TextAreaControlProps = FieldControlProps<TextAreaField, string>;

export type NumberControlProps = FieldControlProps<NumberField, number>;

export type DateControlProps = FieldControlProps<DateField, string>;

export type ToggleControlProps = FieldControlProps<ToggleField, boolean>;

export type ColorControlProps = FieldControlProps<ColorField, string>;

export type TemplateCardProps = {
  template: TemplateDefinition;
  kind: DeviceKind;
  /** The device this visitor gets without choosing, which links then leave out. */
  defaultKind: DeviceKind;
  priority?: boolean;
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

export type StudioActionsProps = {
  onDesktop: boolean;
  requiresSignIn: boolean;
  settingUp: boolean;
  saving: boolean;
  isDirty: boolean;
  isSaved: boolean;
  canDownload: boolean;
  error: string | null;
  onSetUp: () => void;
  onSave: () => void;
  onDownload: () => void;
  onCopyLink: () => void;
};

export type StudioHeaderProps = {
  templateName: string;
  isSavedWallpaper: boolean;
  /** Null when signed out: there is nothing to name yet. */
  name: string | null;
  onNameChange: (name: string) => void;
  onReset: () => void;
};

export type StudioStageProps = {
  device: DeviceModel;
  kind: DeviceKind;
  onKindChange: (kind: DeviceKind) => void;
  desktopSize: number;
  onDesktopSizeChange: (size: number) => void;
  widgets: WidgetPlacement;
  imageUrl: string | null;
  loading: boolean;
  placeholder: string;
  error: string | null;
};

export type StudioFieldsProps = {
  groups: FieldGroupEntry<TemplateField>[];
  values: OptionValues;
  onChange: (key: string, value: OptionValue) => void;
  /** Hide the group headings when the tab only holds one group. */
  hideTitles?: boolean;
  invalidKey?: string | null;
};

export type PresetSwatchTileProps = {
  preset: StylePreset;
  active?: boolean;
};

export type PresetStripProps = {
  activeId: string | null;
  onApply: (preset: StylePreset) => void;
};

export type TemplateGalleryProps = {
  initialQuery: string;
  initialCategory: GalleryCategory;
  initialKind: DeviceKind;
  defaultKind: DeviceKind;
};

export type TemplatesPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export type WallpaperThumbProps = {
  src: string;
  alt: string;
  kind?: DeviceKind;
  clock?: boolean;
  /** Shown in the menu bar of a desktop thumbnail. */
  date?: string;
  priority?: boolean;
  sizes: string;
  className?: string;
};

export type GallerySectionProps = {
  id: string;
  title: string;
} & TemplateGridProps;

export type TemplateGridProps = {
  templates: TemplateDefinition[];
  kind: DeviceKind;
  defaultKind: DeviceKind;
  priority?: boolean;
};

export type DeviceToggleProps = {
  value: DeviceKind;
  onValueChange: (kind: DeviceKind) => void;
  className?: string;
};
