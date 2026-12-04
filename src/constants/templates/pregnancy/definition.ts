import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import type { TemplateDefinition } from "@/types/templates/definition";

export const PREGNANCY_FIELD_KEYS = {
  dueDate: "dueDate",
  name: "name",
  unit: "unit",
  trimesters: "trimesters",
  size: "size",
} as const;

export const PREGNANCY_TEMPLATE: TemplateDefinition = {
  slug: "pregnancy",
  name: "Pregnancy",
  tagline: "Forty weeks, one dot at a time",
  description:
    "Every week (or day) of your pregnancy from your due date, shaded by trimester, with this week's number and how big the baby is right now.",
  category: "life",
  isNew: true,
  usesCells: true,
  fields: [
    {
      key: PREGNANCY_FIELD_KEYS.dueDate,
      label: "Due date",
      group: FIELD_GROUPS.content,
      type: "date",
      required: true,
      defaultValue: "",
    },
    {
      key: PREGNANCY_FIELD_KEYS.name,
      label: "Baby's nickname",
      group: FIELD_GROUPS.content,
      hint: "Optional. Used in the text underneath.",
      type: "text",
      placeholder: "Bean",
      maxLength: 24,
      defaultValue: "",
    },
    {
      key: PREGNANCY_FIELD_KEYS.unit,
      label: "One dot per",
      group: FIELD_GROUPS.layout,
      type: "select",
      display: "segmented",
      options: [
        { value: "week", label: "Week" },
        { value: "day", label: "Day" },
      ],
      defaultValue: "week",
    },
    {
      key: PREGNANCY_FIELD_KEYS.trimesters,
      label: "Shade by trimester",
      group: FIELD_GROUPS.layout,
      type: "toggle",
      defaultValue: true,
    },
    {
      key: PREGNANCY_FIELD_KEYS.size,
      label: "Show baby's size",
      group: FIELD_GROUPS.text,
      hint: "Compared to a fruit or vegetable, from week 4.",
      type: "toggle",
      defaultValue: true,
    },
  ],
  sampleValues: { dueDate: "+120d", palette: "rose" },
};
