export type DateRangeId =
  | "this-year"
  | "last-365"
  | "this-quarter"
  | "last-90"
  | "this-month"
  | "last-30"
  | "this-week"
  | "pick-year";

export type DateRange = {
  start: string;
  end: string;
  label: string;
};

export type DayLayout = "flow" | "weeks" | "months";
