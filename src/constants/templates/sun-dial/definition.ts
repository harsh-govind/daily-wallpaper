import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import { locationFields } from "@/constants/templates/shared/locations";
import type { TemplateDefinition } from "@/types/templates/definition";

export const SUN_DIAL_FIELD_KEYS = {
  clock: "clock",
  goldenHour: "goldenHour",
  hours: "hours",
} as const;

export const SUN_DIAL_TEMPLATE: TemplateDefinition = {
  slug: "sun-dial",
  name: "Sun Dial",
  tagline: "Today's light as a 24-hour ring",
  description:
    "A 24-hour dial of today in your city: night, twilight, golden hour and daylight as arcs, with sunrise, sunset and day length. Midnight sits at the bottom, noon at the top.",
  category: "sky",
  isNew: true,
  usesCells: false,
  fields: [
    ...locationFields(""),
    {
      key: SUN_DIAL_FIELD_KEYS.goldenHour,
      label: "Show golden hour",
      group: FIELD_GROUPS.layout,
      type: "toggle",
      defaultValue: true,
    },
    {
      key: SUN_DIAL_FIELD_KEYS.hours,
      label: "Hour marks",
      group: FIELD_GROUPS.layout,
      type: "select",
      display: "segmented",
      options: [
        { value: "24", label: "Every hour" },
        { value: "4", label: "Quarters" },
        { value: "0", label: "None" },
      ],
      defaultValue: "24",
    },
    {
      key: SUN_DIAL_FIELD_KEYS.clock,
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
  sampleValues: { city: "Berlin", palette: "ember" },
};
