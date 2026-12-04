import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import type { TemplateDefinition } from "@/types/templates/definition";

export const TEAM_HOURS_FIELD_KEYS = {
  places: "places",
  dayStart: "dayStart",
  dayEnd: "dayEnd",
  clock: "clock",
} as const;

export const TEAM_HOURS_TEMPLATE: TemplateDefinition = {
  slug: "team-hours",
  name: "Team Hours",
  tagline: "When your people around the world are awake",
  description:
    "One row per city, laid out in your own hours, with everyone's working day filled in and the hours you all share highlighted. Daylight-saving shifts are handled for you, day by day.",
  category: "time",
  usesCells: true,
  fields: [
    {
      key: TEAM_HOURS_FIELD_KEYS.places,
      label: "Cities or time zones",
      group: FIELD_GROUPS.content,
      hint: "One per line, up to 6. A city name or a zone like Asia/Tokyo. Add a label after a comma: Tokyo, Aiko",
      type: "textarea",
      placeholder: "London\nNew York, Sam\nAsia/Kolkata, Priya",
      maxLength: 400,
      defaultValue: "",
    },
    {
      key: TEAM_HOURS_FIELD_KEYS.dayStart,
      label: "Working day starts",
      group: FIELD_GROUPS.content,
      type: "number",
      min: 0,
      max: 23,
      step: 1,
      unit: ":00",
      defaultValue: 9,
    },
    {
      key: TEAM_HOURS_FIELD_KEYS.dayEnd,
      label: "Working day ends",
      group: FIELD_GROUPS.content,
      type: "number",
      min: 1,
      max: 24,
      step: 1,
      unit: ":00",
      defaultValue: 18,
    },
    {
      key: TEAM_HOURS_FIELD_KEYS.clock,
      label: "Clock format",
      group: FIELD_GROUPS.text,
      type: "select",
      display: "segmented",
      options: [
        { value: "12", label: "12h" },
        { value: "24", label: "24h" },
      ],
      defaultValue: "24",
    },
  ],
  sampleValues: {
    places: "America/New_York, New York\nEurope/London, London\nEurope/Warsaw, Warsaw",
    palette: "github",
    shape: "rounded",
  },
};
