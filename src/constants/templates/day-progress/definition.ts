import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import type { TemplateDefinition } from "@/types/templates/definition";

export const DAY_PROGRESS_FIELD_KEYS = {
  resolution: "resolution",
  wake: "wake",
  sleep: "sleep",
  sleepStyle: "sleepStyle",
  clock: "clock",
} as const;

export const DAY_PROGRESS_TEMPLATE: TemplateDefinition = {
  slug: "day-progress",
  name: "Day Progress",
  tagline: "Today's hours, ticking away",
  description:
    "Your day as hours, half hours or quarter hours, with your sleeping hours dimmed or hidden. Pair it with an hourly Shortcut automation to watch it fill.",
  category: "time",
  isNew: true,
  usesCells: true,
  fields: [
    {
      key: DAY_PROGRESS_FIELD_KEYS.resolution,
      label: "Each dot is",
      group: FIELD_GROUPS.layout,
      type: "select",
      display: "segmented",
      options: [
        { value: "60", label: "1 hour" },
        { value: "30", label: "30 min" },
        { value: "15", label: "15 min" },
      ],
      defaultValue: "30",
    },
    {
      key: DAY_PROGRESS_FIELD_KEYS.wake,
      label: "Wake up",
      group: FIELD_GROUPS.content,
      type: "number",
      min: 0,
      max: 23,
      step: 1,
      unit: ":00",
      defaultValue: 7,
    },
    {
      key: DAY_PROGRESS_FIELD_KEYS.sleep,
      label: "Bedtime",
      group: FIELD_GROUPS.content,
      type: "number",
      min: 0,
      max: 24,
      step: 1,
      unit: ":00",
      defaultValue: 23,
    },
    {
      key: DAY_PROGRESS_FIELD_KEYS.sleepStyle,
      label: "Sleeping hours",
      group: FIELD_GROUPS.layout,
      type: "select",
      display: "segmented",
      options: [
        { value: "dim", label: "Dim" },
        { value: "hide", label: "Hide" },
        { value: "show", label: "Show" },
      ],
      defaultValue: "dim",
    },
    {
      key: DAY_PROGRESS_FIELD_KEYS.clock,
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
  sampleValues: { palette: "ocean" },
};
