import {
  ACTIVITY_STAT_OPTIONS,
  DAY_LABEL_OPTIONS,
  LEVEL_MODE_OPTIONS,
  STREAK_HIGHLIGHT_OPTIONS,
} from "@/constants/templates/shared/activity";
import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import {
  DATE_RANGE_OPTIONS,
  DAY_LAYOUT_OPTIONS,
  PICK_YEAR_OPTION,
  WEEK_START_OPTIONS,
} from "@/constants/templates/shared/ranges";
import type { FieldOption, TemplateField } from "@/types/templates/definition";

export const SHARED_FIELD_KEYS = {
  range: "range",
  year: "year",
  layout: "layout",
  weekStart: "weekStart",
  primaryStat: "primaryStat",
  secondaryStat: "secondaryStat",
  levels: "levels",
  dayLabels: "dayLabels",
  streak: "streak",
} as const;

type RangeFieldOptions = {
  defaultRange?: string;
  options?: FieldOption[];
  allowPickYear?: boolean;
  minYear?: number;
};

export function rangeFields({
  defaultRange = "this-year",
  options = DATE_RANGE_OPTIONS,
  allowPickYear = false,
  minYear = 2008,
}: RangeFieldOptions = {}): TemplateField[] {
  const fields: TemplateField[] = [
    {
      key: SHARED_FIELD_KEYS.range,
      label: "Period",
      group: FIELD_GROUPS.range,
      type: "select",
      options: allowPickYear ? [...options, PICK_YEAR_OPTION] : options,
      defaultValue: defaultRange,
    },
  ];

  if (allowPickYear) {
    fields.push({
      key: SHARED_FIELD_KEYS.year,
      label: "Year",
      group: FIELD_GROUPS.range,
      type: "number",
      min: minYear,
      max: 2100,
      step: 1,
      defaultValue: new Date().getFullYear() - 1,
      showWhen: { key: SHARED_FIELD_KEYS.range, equals: "pick-year" },
    });
  }

  return fields;
}

export function dayLayoutFields(defaultLayout = "flow"): TemplateField[] {
  return [
    {
      key: SHARED_FIELD_KEYS.layout,
      label: "Arrangement",
      group: FIELD_GROUPS.layout,
      hint: "Dots flow continuously, weeks align to weekdays, months show mini calendars.",
      type: "select",
      display: "segmented",
      options: DAY_LAYOUT_OPTIONS,
      defaultValue: defaultLayout,
    },
    {
      key: SHARED_FIELD_KEYS.weekStart,
      label: "Week starts on",
      group: FIELD_GROUPS.layout,
      type: "select",
      display: "segmented",
      options: WEEK_START_OPTIONS,
      defaultValue: "1",
      showWhen: { key: SHARED_FIELD_KEYS.layout, equals: ["weeks", "months"] },
    },
  ];
}

export function activityStatFields(primary = "total", secondary = "current-streak"): TemplateField[] {
  return [
    {
      key: SHARED_FIELD_KEYS.primaryStat,
      label: "Headline stat",
      group: FIELD_GROUPS.text,
      type: "select",
      options: ACTIVITY_STAT_OPTIONS,
      defaultValue: primary,
    },
    {
      key: SHARED_FIELD_KEYS.secondaryStat,
      label: "Second line",
      group: FIELD_GROUPS.text,
      type: "select",
      options: ACTIVITY_STAT_OPTIONS,
      defaultValue: secondary,
    },
  ];
}

export function levelModeField(): TemplateField {
  return {
    key: SHARED_FIELD_KEYS.levels,
    label: "Color intensity",
    group: FIELD_GROUPS.layout,
    type: "select",
    display: "segmented",
    options: LEVEL_MODE_OPTIONS,
    defaultValue: "quartiles",
  };
}

export function activityCellFields(): TemplateField[] {
  return [
    {
      key: SHARED_FIELD_KEYS.dayLabels,
      label: "Show on each day",
      group: FIELD_GROUPS.layout,
      hint: "Count prints that day's total inside the dot. Works best with fewer, larger dots.",
      type: "select",
      display: "segmented",
      options: DAY_LABEL_OPTIONS,
      defaultValue: "none",
    },
    {
      key: SHARED_FIELD_KEYS.streak,
      label: "Highlight streak",
      group: FIELD_GROUPS.layout,
      hint: "Paints the days of that streak in your text color.",
      type: "select",
      display: "segmented",
      options: STREAK_HIGHLIGHT_OPTIONS,
      defaultValue: "none",
    },
  ];
}
