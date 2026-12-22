import { DEFAULT_DESKTOP_ID, DESKTOP_MODELS } from "@/constants/devices/desktop";
import { DEFAULT_MODEL_ID, IPHONE_MODELS } from "@/constants/devices/iphone";
import { PATTERN_STYLE_OPTIONS } from "@/constants/templates/daily-pattern/pattern";
import { BACKDROP_DEFAULT_INTENSITY, BACKDROP_OPTIONS, BACKDROP_STYLES, PHOTO_BACKDROP } from "@/constants/wallpaper/backdrop";
import { DEFAULT_DESKTOP_POSITION, DESKTOP_LAYOUT, DESKTOP_POSITIONS } from "@/constants/wallpaper/desktop";
import { DEFAULT_PALETTE_ID, PALETTES } from "@/constants/wallpaper/palettes";
import { DEFAULT_WIDGET_PLACEMENT, WIDGET_PLACEMENTS } from "@/constants/wallpaper/widgets";
import type { DeviceKind } from "@/types/devices/device";
import type { TemplateField } from "@/types/templates/definition";

export const FIELD_GROUPS = {
  content: "Details",
  range: "Range",
  layout: "Layout",
  text: "Text",
  colors: "Colors",
  backdrop: "Background",
  photo: "Your photo",
  dots: "Dots",
  device: "Device",
} as const;

export const COMMON_FIELD_KEYS = {
  screen: "screen",
  model: "model",
  display: "display",
  desktopPosition: "desktopPosition",
  desktopSize: "desktopSize",
  widgets: "widgets",
  palette: "palette",
  customColors: "customColors",
  accent: "accent",
  background: "background",
  backdrop: "backdrop",
  backdropIntensity: "backdropIntensity",
  grain: "grain",
  backdropPattern: "backdropPattern",
  photo: "photo",
  photoX: "photoX",
  photoY: "photoY",
  photoFade: "photoFade",
  panel: "panel",
  shape: "shape",
  today: "today",
  footer: "footer",
  gridWidth: "gridWidth",
  dotSize: "dotSize",
} as const;

export const DEFAULT_DEVICE_KIND: DeviceKind = "iphone";

export const DEVICE_KIND_OPTIONS: { value: DeviceKind; label: string }[] = [
  { value: "iphone", label: "iPhone" },
  { value: "desktop", label: "Computer" },
];

const ON_IPHONE = { key: COMMON_FIELD_KEYS.screen, equals: "iphone" } as const;
const ON_DESKTOP = { key: COMMON_FIELD_KEYS.screen, equals: "desktop" } as const;

const ON_PHOTO = { key: COMMON_FIELD_KEYS.backdrop, equals: "photo" } as const;

export const DEVICE_FIELDS: TemplateField[] = [
  {
    key: COMMON_FIELD_KEYS.screen,
    label: "Screen",
    group: FIELD_GROUPS.device,
    type: "select",
    display: "segmented",
    options: DEVICE_KIND_OPTIONS,
    defaultValue: DEFAULT_DEVICE_KIND,
  },
  {
    key: COMMON_FIELD_KEYS.model,
    label: "iPhone",
    group: FIELD_GROUPS.device,
    type: "select",
    options: IPHONE_MODELS.map((device) => ({ value: device.id, label: device.label })),
    defaultValue: DEFAULT_MODEL_ID,
    showWhen: ON_IPHONE,
  },
  {
    key: COMMON_FIELD_KEYS.widgets,
    label: "Lock screen widgets",
    group: FIELD_GROUPS.device,
    hint: "Content moves to stay clear of your widget row.",
    type: "select",
    display: "segmented",
    options: WIDGET_PLACEMENTS.map((option) => ({ value: option.id, label: option.label })),
    defaultValue: DEFAULT_WIDGET_PLACEMENT,
    showWhen: ON_IPHONE,
  },
  {
    key: COMMON_FIELD_KEYS.display,
    label: "Display",
    group: FIELD_GROUPS.device,
    type: "select",
    options: DESKTOP_MODELS.map((device) => ({ value: device.id, label: device.label })),
    defaultValue: DEFAULT_DESKTOP_ID,
    showWhen: ON_DESKTOP,
  },
  {
    key: COMMON_FIELD_KEYS.desktopPosition,
    label: "Position",
    group: FIELD_GROUPS.device,
    hint: "Keep content away from the side where your desktop icons sit.",
    type: "select",
    display: "segmented",
    options: DESKTOP_POSITIONS.map((option) => ({ value: option.id, label: option.label })),
    defaultValue: DEFAULT_DESKTOP_POSITION,
    showWhen: ON_DESKTOP,
  },
  {
    key: COMMON_FIELD_KEYS.desktopSize,
    label: "Content size",
    hint: "Make it smaller to show more of the background.",
    group: FIELD_GROUPS.device,
    type: "number",
    min: DESKTOP_LAYOUT.minSize,
    max: DESKTOP_LAYOUT.maxSize,
    step: 1,
    unit: "%",
    defaultValue: DESKTOP_LAYOUT.defaultSize,
    showWhen: ON_DESKTOP,
  },
];

export const STYLE_FIELDS: TemplateField[] = [
  {
    key: COMMON_FIELD_KEYS.palette,
    label: "Palette",
    group: FIELD_GROUPS.colors,
    type: "select",
    display: "palette",
    options: PALETTES.map((palette) => ({ value: palette.id, label: palette.label })),
    defaultValue: DEFAULT_PALETTE_ID,
  },
  {
    key: COMMON_FIELD_KEYS.customColors,
    label: "Custom colors",
    group: FIELD_GROUPS.colors,
    type: "toggle",
    defaultValue: false,
  },
  {
    key: COMMON_FIELD_KEYS.accent,
    label: "Accent",
    group: FIELD_GROUPS.colors,
    type: "color",
    defaultValue: "#39d353",
    showWhen: { key: COMMON_FIELD_KEYS.customColors, equals: "true" },
  },
  {
    key: COMMON_FIELD_KEYS.background,
    label: "Background",
    group: FIELD_GROUPS.colors,
    type: "color",
    defaultValue: "#000000",
    showWhen: { key: COMMON_FIELD_KEYS.customColors, equals: "true" },
  },
  {
    key: COMMON_FIELD_KEYS.backdrop,
    label: "Style",
    group: FIELD_GROUPS.backdrop,
    hint: "Built from your palette colors.",
    type: "select",
    options: BACKDROP_OPTIONS,
    defaultValue: "solid",
  },
  {
    key: COMMON_FIELD_KEYS.backdropIntensity,
    label: "Intensity",
    group: FIELD_GROUPS.backdrop,
    type: "number",
    min: 10,
    max: 100,
    step: 5,
    unit: "%",
    defaultValue: BACKDROP_DEFAULT_INTENSITY,
    showWhen: { key: COMMON_FIELD_KEYS.backdrop, equals: BACKDROP_STYLES.filter((style) => style !== "solid" && style !== "photo") },
  },
  {
    key: COMMON_FIELD_KEYS.backdropPattern,
    label: "Pattern",
    group: FIELD_GROUPS.backdrop,
    type: "select",
    options: PATTERN_STYLE_OPTIONS,
    defaultValue: "truchet",
    showWhen: { key: COMMON_FIELD_KEYS.backdrop, equals: "pattern" },
  },
  {
    key: COMMON_FIELD_KEYS.photo,
    label: "Photo",
    group: FIELD_GROUPS.photo,
    type: "photo",
    defaultValue: "",
    showWhen: ON_PHOTO,
  },
  {
    key: COMMON_FIELD_KEYS.photoX,
    label: "Left to right",
    group: FIELD_GROUPS.photo,
    hint: "Slides a wide photo to choose the part that shows.",
    type: "number",
    min: 0,
    max: 100,
    step: 1,
    unit: "%",
    defaultValue: PHOTO_BACKDROP.focus,
    showWhen: ON_PHOTO,
  },
  {
    key: COMMON_FIELD_KEYS.photoY,
    label: "Top to bottom",
    group: FIELD_GROUPS.photo,
    hint: "Slides a tall photo to choose the part that shows.",
    type: "number",
    min: 0,
    max: 100,
    step: 1,
    unit: "%",
    defaultValue: PHOTO_BACKDROP.focus,
    showWhen: ON_PHOTO,
  },
  {
    key: COMMON_FIELD_KEYS.photoFade,
    label: "Fade photo",
    group: FIELD_GROUPS.photo,
    hint: "Fades your photo so the dots and text stand out.",
    type: "number",
    min: 0,
    max: 90,
    step: 1,
    unit: "%",
    defaultValue: PHOTO_BACKDROP.fade,
    showWhen: ON_PHOTO,
  },
  {
    key: COMMON_FIELD_KEYS.panel,
    label: "Frosted panel behind content",
    group: FIELD_GROUPS.backdrop,
    hint: "A blurred panel that keeps dots and text clear over busy backgrounds.",
    type: "toggle",
    defaultValue: true,
    showWhen: { key: COMMON_FIELD_KEYS.backdrop, equals: BACKDROP_STYLES.filter((style) => style !== "solid") },
  },
  {
    key: COMMON_FIELD_KEYS.grain,
    label: "Film grain",
    group: FIELD_GROUPS.backdrop,
    hint: "A fine noise texture over the background.",
    type: "toggle",
    defaultValue: false,
  },
];

export const CELL_STYLE_FIELDS: TemplateField[] = [
  {
    key: COMMON_FIELD_KEYS.shape,
    label: "Shape",
    group: FIELD_GROUPS.dots,
    type: "select",
    display: "segmented",
    options: [
      { value: "circle", label: "Circle" },
      { value: "rounded", label: "Rounded" },
      { value: "square", label: "Square" },
      { value: "diamond", label: "Diamond" },
      { value: "ring", label: "Ring" },
    ],
    defaultValue: "circle",
  },
  {
    key: COMMON_FIELD_KEYS.today,
    label: "Today marker",
    group: FIELD_GROUPS.dots,
    type: "select",
    display: "segmented",
    options: [
      { value: "ring", label: "Ring" },
      { value: "glow", label: "Glow" },
      { value: "none", label: "None" },
    ],
    defaultValue: "ring",
  },
  {
    key: COMMON_FIELD_KEYS.gridWidth,
    label: "Grid width",
    group: FIELD_GROUPS.dots,
    type: "number",
    min: 40,
    max: 90,
    step: 1,
    unit: "%",
    defaultValue: 62,
  },
  {
    key: COMMON_FIELD_KEYS.dotSize,
    label: "Dot size",
    group: FIELD_GROUPS.dots,
    hint: "Share of each cell filled by the dot.",
    type: "number",
    min: 40,
    max: 100,
    step: 1,
    unit: "%",
    defaultValue: 72,
  },
];

export const FOOTER_FIELDS: TemplateField[] = [
  {
    key: COMMON_FIELD_KEYS.footer,
    label: "Show stats text",
    group: FIELD_GROUPS.text,
    type: "toggle",
    defaultValue: true,
  },
];
