import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import type { TemplateDefinition } from "@/types/templates/definition";

export const GOAL_PACE_FIELD_KEYS = {
  title: "title",
  unit: "unit",
  target: "target",
  done: "done",
  start: "start",
  end: "end",
} as const;

export const GOAL_PACE_TEMPLATE: TemplateDefinition = {
  slug: "goal-pace",
  name: "Goal Pace",
  tagline: "Are you ahead or behind on your goal?",
  description:
    "Books this year, runs this month, chapters by the deadline: one dot per unit, filled for what you've done, with a marker where you should be today and the pace you need from here.",
  category: "data",
  usesCells: true,
  fields: [
    {
      key: GOAL_PACE_FIELD_KEYS.title,
      label: "Goal",
      group: FIELD_GROUPS.content,
      type: "text",
      placeholder: "Read 24 books",
      maxLength: 40,
      defaultValue: "Reading goal",
    },
    {
      key: GOAL_PACE_FIELD_KEYS.unit,
      label: "Unit",
      group: FIELD_GROUPS.content,
      type: "text",
      placeholder: "books",
      maxLength: 16,
      defaultValue: "books",
    },
    {
      key: GOAL_PACE_FIELD_KEYS.target,
      label: "Target",
      group: FIELD_GROUPS.content,
      type: "number",
      min: 1,
      max: 1000,
      step: 1,
      defaultValue: 24,
    },
    {
      key: GOAL_PACE_FIELD_KEYS.done,
      label: "Done so far",
      group: FIELD_GROUPS.content,
      hint: "Update this whenever you make progress. The URL stays the same apart from this number.",
      type: "number",
      min: 0,
      max: 1000,
      step: 1,
      defaultValue: 0,
    },
    {
      key: GOAL_PACE_FIELD_KEYS.start,
      label: "From",
      group: FIELD_GROUPS.range,
      type: "date",
      defaultValue: "today",
    },
    {
      key: GOAL_PACE_FIELD_KEYS.end,
      label: "Until",
      group: FIELD_GROUPS.range,
      type: "date",
      defaultValue: "+1y",
    },
  ],
  sampleValues: { start: "-200d", end: "+165d", target: 24, done: 15, palette: "ember" },
};
