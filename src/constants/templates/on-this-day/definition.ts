import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import { TEXT_STYLE_FIELDS } from "@/constants/templates/shared/text";
import type { TemplateDefinition } from "@/types/templates/definition";

export const ON_THIS_DAY_FIELD_KEYS = {
  kind: "kind",
  era: "era",
} as const;

export const ON_THIS_DAY_TEMPLATE: TemplateDefinition = {
  slug: "on-this-day",
  name: "On This Day",
  tagline: "A moment from history, every morning",
  description:
    "Something that happened on today's date, pulled fresh from Wikipedia every day. Pick events or births and how far back in time to look.",
  category: "words",
  isNew: true,
  usesCells: false,
  fields: [
    {
      key: ON_THIS_DAY_FIELD_KEYS.kind,
      label: "Show",
      group: FIELD_GROUPS.content,
      type: "select",
      display: "segmented",
      options: [
        { value: "selected", label: "Highlights" },
        { value: "events", label: "Events" },
        { value: "births", label: "Births" },
      ],
      defaultValue: "selected",
    },
    {
      key: ON_THIS_DAY_FIELD_KEYS.era,
      label: "From",
      group: FIELD_GROUPS.content,
      type: "select",
      display: "segmented",
      options: [
        { value: "any", label: "Any time" },
        { value: "modern", label: "1900+" },
        { value: "classic", label: "Before 1900" },
      ],
      defaultValue: "any",
    },
    ...TEXT_STYLE_FIELDS,
  ],
  sampleValues: { palette: "paper" },
};
