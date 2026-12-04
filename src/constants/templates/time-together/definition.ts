import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import type { TemplateDefinition } from "@/types/templates/definition";

export const TIME_TOGETHER_FIELD_KEYS = {
  name: "name",
  birthDate: "birthDate",
  lifespan: "lifespan",
  perYear: "perYear",
  moment: "moment",
  myBirthDate: "myBirthDate",
} as const;

export const TIME_TOGETHER_TEMPLATE: TemplateDefinition = {
  slug: "time-together",
  name: "Time Together",
  tagline: "How many more visits with the people you love",
  description:
    "If you see someone a few times a year, the visits you have left are countable. Each dot is one more time together, based on their age, how often you meet and a life expectancy you choose. A gentle nudge to call your mum.",
  category: "life",
  usesCells: true,
  fields: [
    {
      key: TIME_TOGETHER_FIELD_KEYS.name,
      label: "Who",
      group: FIELD_GROUPS.content,
      type: "text",
      placeholder: "Mum",
      maxLength: 24,
      defaultValue: "Mum",
    },
    {
      key: TIME_TOGETHER_FIELD_KEYS.birthDate,
      label: "Their birthday",
      group: FIELD_GROUPS.content,
      type: "date",
      required: true,
      defaultValue: "",
    },
    {
      key: TIME_TOGETHER_FIELD_KEYS.myBirthDate,
      label: "Your birthday",
      group: FIELD_GROUPS.content,
      hint: "Optional. If you're likely to outlive the count, it uses whichever life ends first.",
      type: "date",
      defaultValue: "",
    },
    {
      key: TIME_TOGETHER_FIELD_KEYS.perYear,
      label: "Times per year",
      group: FIELD_GROUPS.content,
      type: "number",
      min: 1,
      max: 365,
      step: 1,
      defaultValue: 6,
    },
    {
      key: TIME_TOGETHER_FIELD_KEYS.moment,
      label: "Counting",
      group: FIELD_GROUPS.content,
      type: "select",
      display: "segmented",
      options: [
        { value: "visits", label: "Visits" },
        { value: "dinners", label: "Dinners" },
        { value: "calls", label: "Calls" },
        { value: "trips", label: "Trips" },
      ],
      defaultValue: "visits",
    },
    {
      key: TIME_TOGETHER_FIELD_KEYS.lifespan,
      label: "Life expectancy",
      group: FIELD_GROUPS.content,
      type: "number",
      min: 50,
      max: 110,
      step: 1,
      unit: " yrs",
      defaultValue: 85,
    },
  ],
  sampleValues: { name: "Mum", birthDate: "1962-03-08", perYear: 6, palette: "rose" },
};
