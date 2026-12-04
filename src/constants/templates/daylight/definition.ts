import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import { locationFields } from "@/constants/templates/shared/locations";
import type { TemplateDefinition } from "@/types/templates/definition";

export const DAYLIGHT_FIELD_KEYS = {
  clock: "clock",
  twilight: "twilight",
} as const;

export const DAYLIGHT_TEMPLATE: TemplateDefinition = {
  slug: "daylight",
  name: "Daylight",
  tagline: "Sunrise to sunset, all year long",
  description:
    "A year of daylight for your city: each day a sliver from sunrise to sunset, so you can see the days stretch and shrink. Today's times and the change since yesterday are underneath.",
  category: "sky",
  isNew: true,
  usesCells: false,
  fields: [
    ...locationFields(""),
    {
      key: DAYLIGHT_FIELD_KEYS.twilight,
      label: "Include twilight",
      group: FIELD_GROUPS.layout,
      hint: "Adds civil twilight before sunrise and after sunset.",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: DAYLIGHT_FIELD_KEYS.clock,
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
  sampleValues: { city: "Reykjavik", palette: "sand" },
};
