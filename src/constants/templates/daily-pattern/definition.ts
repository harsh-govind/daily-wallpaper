import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import type { TemplateDefinition } from "@/types/templates/definition";

export const DAILY_PATTERN_FIELD_KEYS = {
  style: "style",
  density: "density",
  coverage: "coverage",
  seed: "seed",
  caption: "caption",
} as const;

export const DAILY_PATTERN_TEMPLATE: TemplateDefinition = {
  slug: "daily-pattern",
  name: "Daily Pattern",
  tagline: "New generative art every morning",
  description:
    "A pattern grown from today's date, so your lock screen is different every day but the same all day. Truchet arcs, a maze, scattered dots or folded triangles, in your colors.",
  category: "art",
  isNew: true,
  usesCells: false,
  fields: [
    {
      key: DAILY_PATTERN_FIELD_KEYS.style,
      label: "Pattern",
      group: FIELD_GROUPS.content,
      type: "select",
      display: "segmented",
      options: [
        { value: "truchet", label: "Arcs" },
        { value: "maze", label: "Maze" },
        { value: "dots", label: "Dots" },
        { value: "triangles", label: "Folds" },
      ],
      defaultValue: "truchet",
    },
    {
      key: DAILY_PATTERN_FIELD_KEYS.density,
      label: "Tiles across",
      group: FIELD_GROUPS.layout,
      type: "number",
      min: 4,
      max: 24,
      step: 1,
      defaultValue: 9,
    },
    {
      key: DAILY_PATTERN_FIELD_KEYS.coverage,
      label: "Fill",
      group: FIELD_GROUPS.layout,
      hint: "Full screen runs the pattern behind the clock too.",
      type: "select",
      display: "segmented",
      options: [
        { value: "safe", label: "Around the clock" },
        { value: "full", label: "Full screen" },
      ],
      defaultValue: "safe",
    },
    {
      key: DAILY_PATTERN_FIELD_KEYS.seed,
      label: "Variation",
      group: FIELD_GROUPS.content,
      hint: "Any word. Changes the pattern while keeping it daily.",
      type: "text",
      placeholder: "garden",
      maxLength: 24,
      defaultValue: "",
    },
    {
      key: DAILY_PATTERN_FIELD_KEYS.caption,
      label: "Show today's date",
      group: FIELD_GROUPS.text,
      type: "toggle",
      defaultValue: false,
    },
  ],
  sampleValues: { palette: "violet", style: "truchet" },
};
