import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import type { TemplateDefinition } from "@/types/templates/definition";

export const STREAK_FIELD_KEYS = {
  title: "title",
  start: "start",
  display: "countStyle",
  goal: "goal",
} as const;

export const STREAK_TEMPLATE: TemplateDefinition = {
  slug: "streak",
  name: "Streak",
  tagline: "Days since you started, and the next milestone",
  description:
    "For sobriety, a habit or a quit: count the days since you began and watch them fill toward the next milestone: 7, 30, 90, 180, a year, 1,000 days and beyond.",
  category: "life",
  usesCells: true,
  fields: [
    {
      key: STREAK_FIELD_KEYS.title,
      label: "What's the streak?",
      group: FIELD_GROUPS.content,
      type: "text",
      placeholder: "Alcohol free",
      maxLength: 40,
      defaultValue: "Streak",
    },
    {
      key: STREAK_FIELD_KEYS.start,
      label: "Started on",
      group: FIELD_GROUPS.content,
      type: "date",
      required: true,
      defaultValue: "",
    },
    {
      key: STREAK_FIELD_KEYS.goal,
      label: "Milestones",
      group: FIELD_GROUPS.content,
      type: "select",
      options: [
        { value: "auto", label: "Automatic (7, 30, 90, 180, 365, 1000…)" },
        { value: "30", label: "Every 30 days" },
        { value: "100", label: "Every 100 days" },
        { value: "365", label: "Every year" },
      ],
      defaultValue: "auto",
    },
    {
      key: STREAK_FIELD_KEYS.display,
      legacyKey: "display",
      label: "Display",
      group: FIELD_GROUPS.layout,
      type: "select",
      display: "segmented",
      options: [
        { value: "dots", label: "Dots" },
        { value: "number", label: "Number" },
      ],
      defaultValue: "dots",
    },
  ],
  sampleValues: { title: "Alcohol free", start: "-47d", palette: "ocean" },
};
