import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import { locationFields } from "@/constants/templates/shared/locations";
import type { TemplateDefinition } from "@/types/templates/definition";

export const WEEK_AHEAD_FIELD_KEYS = {
  unit: "unit",
  days: "days",
  colors: "colors",
} as const;

export const WEEK_AHEAD_TEMPLATE: TemplateDefinition = {
  slug: "week-ahead",
  name: "Week Ahead",
  tagline: "The coming week's weather at a glance",
  description:
    "Every morning, the days ahead for your city: highs and lows as range bars on one shared scale, the chance of rain, and a one-word sky. Plan the week from your lock screen.",
  category: "data",
  usesCells: false,
  fields: [
    ...locationFields(""),
    {
      key: WEEK_AHEAD_FIELD_KEYS.days,
      label: "Days",
      group: FIELD_GROUPS.range,
      type: "select",
      display: "segmented",
      options: [
        { value: "5", label: "5" },
        { value: "7", label: "7" },
        { value: "10", label: "10" },
      ],
      defaultValue: "7",
    },
    {
      key: WEEK_AHEAD_FIELD_KEYS.unit,
      label: "Units",
      group: FIELD_GROUPS.layout,
      type: "select",
      display: "segmented",
      options: [
        { value: "celsius", label: "°C" },
        { value: "fahrenheit", label: "°F" },
      ],
      defaultValue: "celsius",
    },
    {
      key: WEEK_AHEAD_FIELD_KEYS.colors,
      label: "Bar colors",
      group: FIELD_GROUPS.colors,
      type: "select",
      display: "segmented",
      options: [
        { value: "temperature", label: "Cold → hot" },
        { value: "palette", label: "Palette" },
      ],
      defaultValue: "temperature",
    },
  ],
  sampleValues: { city: "Berlin" },
};
