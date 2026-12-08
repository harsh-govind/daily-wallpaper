export type ActivityCounts = Map<string, number>;

export type ActivityStats = {
  total: number;
  activeDays: number;
  currentStreak: number;
  longestStreak: number;
  bestDay: { date: string; count: number } | null;
  average: number;
};

export type ActivityStatId =
  | "total"
  | "current-streak"
  | "longest-streak"
  | "active-days"
  | "best-day"
  | "average"
  | "days-left"
  | "none";

export type DayLabelMode = "none" | "count" | "date";

export type StreakHighlight = "none" | "current" | "longest";
