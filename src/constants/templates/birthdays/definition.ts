import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import type { TemplateDefinition } from "@/types/templates/definition";

export const BIRTHDAYS_FIELD_KEYS = {
  people: "people",
  count: "count",
} as const;

export const BIRTHDAYS_TEMPLATE: TemplateDefinition = {
  slug: "birthdays",
  name: "Birthdays",
  tagline: "Never miss the next one",
  description:
    "Your people's birthdays, soonest first, with how many days away and the age they're turning when you know the year. On the day, it says so.",
  category: "life",
  usesCells: false,
  fields: [
    {
      key: BIRTHDAYS_FIELD_KEYS.people,
      label: "Birthdays",
      group: FIELD_GROUPS.content,
      hint: "One per line: YYYY-MM-DD Name, or MM-DD Name if you don't know the year.",
      type: "textarea",
      placeholder: "1990-02-14 Alex\n07-09 Sam",
      maxLength: 3000,
      defaultValue: "",
    },
    {
      key: BIRTHDAYS_FIELD_KEYS.count,
      label: "Show next",
      group: FIELD_GROUPS.content,
      type: "select",
      display: "segmented",
      options: [
        { value: "3", label: "3" },
        { value: "5", label: "5" },
        { value: "8", label: "8" },
      ],
      defaultValue: "5",
    },
  ],
  sampleValues: {
    people: "1990-12-19 Alex\n12-25 Grandpa\n1988-01-06 Sam\n2019-02-02 Mia\n1965-03-17 Dad",
    palette: "sand",
  },
};
