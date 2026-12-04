import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import { locationFields } from "@/constants/templates/shared/locations";
import type { TemplateDefinition } from "@/types/templates/definition";

export const AIR_QUALITY_FIELD_KEYS = {
  index: "index",
  clock: "clock",
} as const;

export const AIR_QUALITY_TEMPLATE: TemplateDefinition = {
  slug: "air-quality",
  name: "Air Today",
  tagline: "Hour-by-hour air quality, and the best time to go out",
  description:
    "Today and tomorrow's air quality forecast for your city, one bar per hour in the official index colors, with the cleanest window to run, walk or open the windows.",
  category: "data",
  usesCells: false,
  fields: [
    ...locationFields(""),
    {
      key: AIR_QUALITY_FIELD_KEYS.index,
      label: "Index",
      group: FIELD_GROUPS.content,
      type: "select",
      display: "segmented",
      options: [
        { value: "us", label: "US AQI" },
        { value: "european", label: "European AQI" },
      ],
      defaultValue: "us",
    },
    {
      key: AIR_QUALITY_FIELD_KEYS.clock,
      label: "Clock format",
      group: FIELD_GROUPS.text,
      type: "select",
      display: "segmented",
      options: [
        { value: "12", label: "12h" },
        { value: "24", label: "24h" },
      ],
      defaultValue: "12",
    },
  ],
  sampleValues: { city: "Berlin", palette: "mono" },
};
