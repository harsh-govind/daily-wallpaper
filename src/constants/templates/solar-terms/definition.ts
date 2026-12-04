import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import type { TemplateDefinition } from "@/types/templates/definition";

export const SOLAR_TERMS_FIELD_KEYS = {
  naming: "naming",
} as const;

export const SOLAR_TERMS_TEMPLATE: TemplateDefinition = {
  slug: "solar-terms",
  name: "Solar Terms",
  tagline: "The 24 seasons of the old calendar",
  description:
    "The East Asian calendar splits the year into 24 solar terms of about 15 days, set by the sun's position. Each row is one term, and today's sits in the current one.",
  category: "sky",
  isNew: true,
  usesCells: true,
  fields: [
    {
      key: SOLAR_TERMS_FIELD_KEYS.naming,
      label: "Names",
      group: FIELD_GROUPS.text,
      type: "select",
      display: "segmented",
      options: [
        { value: "english", label: "English" },
        { value: "japanese", label: "Japanese" },
        { value: "chinese", label: "Chinese" },
      ],
      defaultValue: "english",
    },
  ],
  sampleValues: { palette: "rose" },
};
