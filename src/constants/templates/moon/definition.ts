import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import type { TemplateDefinition } from "@/types/templates/definition";

export const MOON_FIELD_KEYS = {
  period: "period",
  hemisphere: "hemisphere",
  layout: "layout",
  weekStart: "weekStart",
} as const;

export const MOON_TEMPLATE: TemplateDefinition = {
  slug: "moon",
  name: "Moon Phases",
  tagline: "Every night's moon, computed",
  description:
    "The moon's phase for every day of the month or year, drawn as it will look from your hemisphere. Includes today's illumination and days to the next full moon.",
  category: "sky",
  isNew: true,
  usesCells: true,
  fields: [
    {
      key: MOON_FIELD_KEYS.period,
      label: "Period",
      group: FIELD_GROUPS.range,
      type: "select",
      display: "segmented",
      options: [
        { value: "month", label: "Month" },
        { value: "next-60", label: "Next 60 days" },
        { value: "year", label: "Year" },
      ],
      defaultValue: "month",
    },
    {
      key: MOON_FIELD_KEYS.hemisphere,
      label: "Hemisphere",
      group: FIELD_GROUPS.range,
      type: "select",
      display: "segmented",
      options: [
        { value: "north", label: "North" },
        { value: "south", label: "South" },
      ],
      defaultValue: "north",
    },
    {
      key: MOON_FIELD_KEYS.layout,
      label: "Arrangement",
      group: FIELD_GROUPS.layout,
      type: "select",
      display: "segmented",
      options: [
        { value: "months", label: "Calendar" },
        { value: "flow", label: "Flow" },
      ],
      defaultValue: "months",
    },
    {
      key: MOON_FIELD_KEYS.weekStart,
      label: "Week starts on",
      group: FIELD_GROUPS.layout,
      type: "select",
      display: "segmented",
      options: [
        { value: "1", label: "Monday" },
        { value: "0", label: "Sunday" },
      ],
      defaultValue: "1",
      showWhen: { key: MOON_FIELD_KEYS.layout, equals: "months" },
    },
  ],
  sampleValues: { palette: "mono" },
};
