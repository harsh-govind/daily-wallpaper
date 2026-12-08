import type { ActivityStatId, DayLabelMode, StreakHighlight } from "@/types/templates/activity";
import type { FieldOption } from "@/types/templates/definition";

export const ACTIVITY_STAT_OPTIONS: FieldOption[] = [
  { value: "total", label: "Total" },
  { value: "current-streak", label: "Current streak" },
  { value: "longest-streak", label: "Longest streak" },
  { value: "active-days", label: "Active days" },
  { value: "best-day", label: "Best day" },
  { value: "average", label: "Daily average" },
  { value: "days-left", label: "Days left" },
  { value: "none", label: "Nothing" },
];

export const LEVEL_MODE_OPTIONS: FieldOption[] = [
  { value: "quartiles", label: "Quartiles" },
  { value: "relative", label: "Relative to best day" },
  { value: "binary", label: "Active or not" },
];

export const ACTIVITY_STAT_IDS = [
  "total",
  "current-streak",
  "longest-streak",
  "active-days",
  "best-day",
  "average",
  "days-left",
  "none",
] as const satisfies readonly ActivityStatId[];

export const DAY_LABEL_OPTIONS: FieldOption[] = [
  { value: "none", label: "None" },
  { value: "count", label: "Count" },
  { value: "date", label: "Date" },
];

export const DAY_LABEL_IDS = ["none", "count", "date"] as const satisfies readonly DayLabelMode[];

export const STREAK_HIGHLIGHT_OPTIONS: FieldOption[] = [
  { value: "none", label: "None" },
  { value: "current", label: "Current" },
  { value: "longest", label: "Longest" },
];

export const STREAK_HIGHLIGHT_IDS = ["none", "current", "longest"] as const satisfies readonly StreakHighlight[];

export const COMPACT_COUNT_THRESHOLD = 1000;
