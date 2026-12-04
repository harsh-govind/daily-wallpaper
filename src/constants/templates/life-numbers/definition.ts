import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import type { TemplateDefinition } from "@/types/templates/definition";

export const LIFE_NUMBERS_FIELD_KEYS = {
  birthDate: "birthDate",
  set: "set",
} as const;

export const LIFE_NUMBERS_TEMPLATE: TemplateDefinition = {
  slug: "life-numbers",
  name: "Life in Numbers",
  tagline: "Days lived, full moons seen, laps of the sun",
  description:
    "Your life so far as big, quiet numbers that tick up every day: days lived, sunrises, full moons, distance travelled around the sun, and the next round-number day to celebrate.",
  category: "life",
  isNew: true,
  usesCells: false,
  fields: [
    {
      key: LIFE_NUMBERS_FIELD_KEYS.birthDate,
      label: "Birthday",
      group: FIELD_GROUPS.content,
      type: "date",
      required: true,
      defaultValue: "",
    },
    {
      key: LIFE_NUMBERS_FIELD_KEYS.set,
      label: "Numbers",
      group: FIELD_GROUPS.content,
      type: "select",
      display: "segmented",
      options: [
        { value: "time", label: "Time" },
        { value: "cosmic", label: "Cosmic" },
        { value: "body", label: "Body" },
      ],
      defaultValue: "time",
    },
  ],
  sampleValues: { birthDate: "1996-05-14", palette: "paper" },
};
