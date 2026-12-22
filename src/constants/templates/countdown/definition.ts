import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import type { TemplateDefinition } from "@/types/templates/definition";

export const COUNTDOWN_FIELD_KEYS = {
  title: "title",
  start: "start",
  target: "target",
  display: "countStyle",
  events: "events",
} as const;

export const COUNTDOWN_TEMPLATE: TemplateDefinition = {
  slug: "countdown",
  name: "Countdown",
  tagline: "Days until the thing that matters",
  description:
    "Count down to a launch, trip, exam or birthday as a field of dots, a progress bar or one huge number, with a list of what's coming next.",
  category: "time",
  usesCells: true,
  fields: [
    {
      key: COUNTDOWN_FIELD_KEYS.title,
      label: "What are you counting down to?",
      group: FIELD_GROUPS.content,
      type: "text",
      placeholder: "Launch day",
      maxLength: 40,
      defaultValue: "Launch day",
    },
    {
      key: COUNTDOWN_FIELD_KEYS.start,
      label: "Counting from",
      group: FIELD_GROUPS.content,
      type: "date",
      defaultValue: "-30d",
    },
    {
      key: COUNTDOWN_FIELD_KEYS.target,
      label: "Target date",
      group: FIELD_GROUPS.content,
      type: "date",
      required: true,
      defaultValue: "+60d",
    },
    {
      key: COUNTDOWN_FIELD_KEYS.display,
      legacyKey: "display",
      label: "Display",
      group: FIELD_GROUPS.layout,
      type: "select",
      display: "segmented",
      options: [
        { value: "dots", label: "Dots" },
        { value: "bar", label: "Bar" },
        { value: "number", label: "Number" },
      ],
      defaultValue: "dots",
    },
    {
      key: COUNTDOWN_FIELD_KEYS.events,
      label: "More events",
      group: FIELD_GROUPS.content,
      hint: "One per line as YYYY-MM-DD Name. The next one shows under the countdown.",
      type: "textarea",
      placeholder: "2027-02-14 Anniversary\n2027-06-01 Summer trip",
      maxLength: 600,
      defaultValue: "",
    },
  ],
  sampleValues: { title: "Launch day", palette: "violet" },
};
