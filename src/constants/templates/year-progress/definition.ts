import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import { dayLayoutFields } from "@/constants/templates/shared/field-factories";
import { COUNTRY_OPTIONS } from "@/constants/templates/shared/locations";
import type { FieldOption, TemplateDefinition } from "@/types/templates/definition";

export const YEAR_PROGRESS_FIELD_KEYS = {
  period: "period",
  hemisphere: "hemisphere",
  weekends: "weekends",
  holidays: "holidays",
  country: "country",
  primaryText: "primaryText",
  secondaryText: "secondaryText",
} as const;

export const PROGRESS_TEXT_OPTIONS: FieldOption[] = [
  { value: "days-left", label: "Days left" },
  { value: "percent", label: "Percent complete" },
  { value: "day-of", label: "Day X of Y" },
  { value: "week-number", label: "Week number" },
  { value: "next-holiday", label: "Next holiday" },
  { value: "none", label: "Nothing" },
];

export const YEAR_PROGRESS_TEMPLATE: TemplateDefinition = {
  slug: "year-progress",
  name: "Year Progress",
  tagline: "Every day of the year, one dot each",
  description:
    "Watch the year, quarter, month, week or season fill up. Shade weekends, mark your country's public holidays and choose the stats underneath.",
  category: "time",
  usesCells: true,
  fields: [
    {
      key: YEAR_PROGRESS_FIELD_KEYS.period,
      label: "Period",
      group: FIELD_GROUPS.range,
      type: "select",
      options: [
        { value: "year", label: "Year" },
        { value: "season", label: "Season" },
        { value: "quarter", label: "Quarter" },
        { value: "month", label: "Month" },
        { value: "week", label: "Week" },
      ],
      defaultValue: "year",
    },
    {
      key: YEAR_PROGRESS_FIELD_KEYS.hemisphere,
      label: "Hemisphere",
      group: FIELD_GROUPS.range,
      hint: "Seasons flip south of the equator.",
      type: "select",
      display: "segmented",
      options: [
        { value: "north", label: "North" },
        { value: "south", label: "South" },
      ],
      defaultValue: "north",
      showWhen: { key: YEAR_PROGRESS_FIELD_KEYS.period, equals: "season" },
    },
    ...dayLayoutFields(),
    {
      key: YEAR_PROGRESS_FIELD_KEYS.weekends,
      label: "Shade weekends",
      group: FIELD_GROUPS.layout,
      type: "toggle",
      defaultValue: false,
    },
    {
      key: YEAR_PROGRESS_FIELD_KEYS.holidays,
      label: "Mark public holidays",
      group: FIELD_GROUPS.content,
      type: "toggle",
      defaultValue: false,
    },
    {
      key: YEAR_PROGRESS_FIELD_KEYS.country,
      label: "Country",
      group: FIELD_GROUPS.content,
      type: "select",
      options: COUNTRY_OPTIONS,
      defaultValue: "US",
      showWhen: { key: YEAR_PROGRESS_FIELD_KEYS.holidays, equals: "true" },
    },
    {
      key: YEAR_PROGRESS_FIELD_KEYS.primaryText,
      label: "Headline",
      group: FIELD_GROUPS.text,
      type: "select",
      options: PROGRESS_TEXT_OPTIONS,
      defaultValue: "days-left",
    },
    {
      key: YEAR_PROGRESS_FIELD_KEYS.secondaryText,
      label: "Second line",
      group: FIELD_GROUPS.text,
      type: "select",
      options: PROGRESS_TEXT_OPTIONS,
      defaultValue: "percent",
    },
  ],
  sampleValues: { palette: "ember" },
};
