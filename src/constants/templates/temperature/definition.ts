import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import { locationFields } from "@/constants/templates/shared/locations";
import type { TemplateDefinition } from "@/types/templates/definition";

export const TEMPERATURE_FIELD_KEYS = {
  unit: "unit",
  colors: "colors",
  forecast: "forecast",
  layout: "layout",
} as const;

export const TEMPERATURE_TEMPLATE: TemplateDefinition = {
  slug: "temperature",
  name: "Temperature Year",
  tagline: "Your city's year in warming stripes",
  description:
    "Every day this year colored by your city's average temperature, from coldest blue to hottest red, plus the next two weeks of forecast.",
  category: "data",
  isNew: true,
  usesCells: true,
  fields: [
    ...locationFields(""),
    {
      key: TEMPERATURE_FIELD_KEYS.unit,
      label: "Units",
      group: FIELD_GROUPS.text,
      type: "select",
      display: "segmented",
      options: [
        { value: "celsius", label: "°C" },
        { value: "fahrenheit", label: "°F" },
      ],
      defaultValue: "celsius",
    },
    {
      key: TEMPERATURE_FIELD_KEYS.colors,
      label: "Color scale",
      group: FIELD_GROUPS.style,
      type: "select",
      display: "segmented",
      options: [
        { value: "stripes", label: "Cold → hot" },
        { value: "palette", label: "Palette" },
      ],
      defaultValue: "stripes",
    },
    {
      key: TEMPERATURE_FIELD_KEYS.forecast,
      label: "Show 14-day forecast",
      group: FIELD_GROUPS.content,
      type: "toggle",
      defaultValue: true,
    },
    {
      key: TEMPERATURE_FIELD_KEYS.layout,
      label: "Arrangement",
      group: FIELD_GROUPS.layout,
      type: "select",
      display: "segmented",
      options: [
        { value: "flow", label: "Dots" },
        { value: "months", label: "Months" },
      ],
      defaultValue: "flow",
    },
  ],
  sampleValues: { city: "Berlin", shape: "square" },
};
