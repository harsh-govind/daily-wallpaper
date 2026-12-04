import type { FieldOption } from "@/types/templates/definition";
import type { DateRangeId, DayLayout } from "@/types/templates/ranges";

export const DATE_RANGE_OPTIONS: FieldOption[] = [
  { value: "this-year", label: "This year" },
  { value: "last-365", label: "Last 365 days" },
  { value: "this-quarter", label: "This quarter" },
  { value: "last-90", label: "Last 90 days" },
  { value: "this-month", label: "This month" },
  { value: "last-30", label: "Last 30 days" },
  { value: "this-week", label: "This week" },
];

export const PICK_YEAR_OPTION: FieldOption = { value: "pick-year", label: "Specific year" };

export const DAY_LAYOUT_OPTIONS: FieldOption[] = [
  { value: "flow", label: "Dots" },
  { value: "weeks", label: "Weeks" },
  { value: "months", label: "Months" },
];

export const WEEK_START_OPTIONS: FieldOption[] = [
  { value: "1", label: "Monday" },
  { value: "0", label: "Sunday" },
];

export const WEEKDAY_INITIALS = ["S", "M", "T", "W", "T", "F", "S"] as const;

export const DATE_RANGE_IDS = [
  "this-year",
  "last-365",
  "this-quarter",
  "last-90",
  "this-month",
  "last-30",
  "this-week",
  "pick-year",
] as const satisfies readonly DateRangeId[];

export const DAY_LAYOUTS = ["flow", "weeks", "months"] as const satisfies readonly DayLayout[];
