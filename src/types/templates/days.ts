import type { Cell } from "@/types/templates/render";

export type DayEntry = {
  date: string;
  cell: Cell;
};

export type MonthBlock = {
  key: string;
  label: string;
  offset: number;
  days: DayEntry[];
};
