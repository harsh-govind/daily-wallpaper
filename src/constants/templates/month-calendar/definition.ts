import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import { COUNTRY_OPTIONS } from "@/constants/templates/shared/locations";
import { WEEK_START_OPTIONS } from "@/constants/templates/shared/ranges";
import type { TemplateDefinition } from "@/types/templates/definition";

export const MONTH_CALENDAR_FIELD_KEYS = {
  month: "month",
  weekStart: "weekStart",
  numbers: "numbers",
  pastStyle: "pastStyle",
  weekends: "weekends",
  events: "events",
  holidays: "holidays",
  country: "country",
} as const;

export const MONTH_CALENDAR_TEMPLATE: TemplateDefinition = {
  slug: "month-calendar",
  name: "Month Calendar",
  tagline: "This month, your dates marked",
  description:
    "A calm month view with day numbers, your own events and public holidays highlighted, and the next thing coming up written underneath.",
  category: "time",
  isNew: true,
  usesCells: true,
  fields: [
    {
      key: MONTH_CALENDAR_FIELD_KEYS.month,
      label: "Month",
      group: FIELD_GROUPS.range,
      type: "select",
      display: "segmented",
      options: [
        { value: "this", label: "This month" },
        { value: "this-next", label: "This + next" },
        { value: "quarter", label: "3 months" },
      ],
      defaultValue: "this",
    },
    {
      key: MONTH_CALENDAR_FIELD_KEYS.events,
      label: "Your dates",
      group: FIELD_GROUPS.content,
      hint: "One per line as YYYY-MM-DD Name. They're highlighted, and the next one shows underneath.",
      type: "textarea",
      placeholder: "2026-12-24 Fly home\n2026-12-31 New Year's Eve party",
      maxLength: 2000,
      defaultValue: "",
    },
    {
      key: MONTH_CALENDAR_FIELD_KEYS.holidays,
      label: "Mark public holidays",
      group: FIELD_GROUPS.content,
      type: "toggle",
      defaultValue: false,
    },
    {
      key: MONTH_CALENDAR_FIELD_KEYS.country,
      label: "Country",
      group: FIELD_GROUPS.content,
      type: "select",
      options: COUNTRY_OPTIONS,
      defaultValue: "US",
      showWhen: { key: MONTH_CALENDAR_FIELD_KEYS.holidays, equals: "true" },
    },
    {
      key: MONTH_CALENDAR_FIELD_KEYS.numbers,
      label: "Show day numbers",
      group: FIELD_GROUPS.layout,
      type: "toggle",
      defaultValue: true,
    },
    {
      key: MONTH_CALENDAR_FIELD_KEYS.pastStyle,
      label: "Past days",
      group: FIELD_GROUPS.layout,
      type: "select",
      display: "segmented",
      options: [
        { value: "filled", label: "Filled" },
        { value: "faded", label: "Faded" },
        { value: "same", label: "Same" },
      ],
      defaultValue: "faded",
    },
    {
      key: MONTH_CALENDAR_FIELD_KEYS.weekends,
      label: "Shade weekends",
      group: FIELD_GROUPS.layout,
      type: "toggle",
      defaultValue: true,
    },
    {
      key: MONTH_CALENDAR_FIELD_KEYS.weekStart,
      label: "Week starts on",
      group: FIELD_GROUPS.layout,
      type: "select",
      display: "segmented",
      options: WEEK_START_OPTIONS,
      defaultValue: "1",
    },
  ],
  sampleValues: { palette: "ocean", shape: "rounded", events: "" },
};
