import type { ReactNode } from "react";

export type SegmentedOption<T extends string = string> = {
  value: T;
  label: string;
  icon?: ReactNode;
};

export type SegmentedProps<T extends string = string> = {
  value: T;
  onValueChange: (value: T) => void;
  options: readonly SegmentedOption<T>[];
  label?: string;
  labelledBy?: string;
  className?: string;
};
