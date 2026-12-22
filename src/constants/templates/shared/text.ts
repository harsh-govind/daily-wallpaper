import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import type { TextAlign, TextFont, TextSize } from "@/types/templates/text";
import type { TemplateField } from "@/types/templates/definition";

export const TEXT_FIELD_KEYS = {
  font: "font",
  size: "size",
  align: "align",
} as const;

export const TEXT_FONTS = ["sans", "serif", "serif-italic"] as const satisfies readonly TextFont[];

export const TEXT_SIZES = ["auto", "small", "medium", "large"] as const satisfies readonly TextSize[];

export const TEXT_ALIGNS = ["left", "center", "right"] as const satisfies readonly TextAlign[];

export const TEXT_STYLE_FIELDS: TemplateField[] = [
  {
    key: TEXT_FIELD_KEYS.font,
    label: "Typeface",
    group: FIELD_GROUPS.text,
    type: "select",
    display: "segmented",
    options: [
      { value: "serif", label: "Serif" },
      { value: "serif-italic", label: "Italic" },
      { value: "sans", label: "Sans" },
    ],
    defaultValue: "serif",
  },
  {
    key: TEXT_FIELD_KEYS.size,
    label: "Text size",
    group: FIELD_GROUPS.text,
    type: "select",
    display: "segmented",
    options: [
      { value: "auto", label: "Fit" },
      { value: "large", label: "L" },
      { value: "medium", label: "M" },
      { value: "small", label: "S" },
    ],
    defaultValue: "auto",
  },
  {
    key: TEXT_FIELD_KEYS.align,
    label: "Alignment",
    group: FIELD_GROUPS.text,
    type: "select",
    display: "segmented",
    options: [
      { value: "left", label: "Left" },
      { value: "center", label: "Center" },
      { value: "right", label: "Right" },
    ],
    defaultValue: "left",
  },
];
