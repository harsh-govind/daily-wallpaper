import type { RelativeTimeStep } from "@/types/project/commits";

export const RECENT_COMMITS = {
  count: 3,
  revalidateSeconds: 3600,
  path: "/commits",
  shortShaLength: 7,
  recentWindowMs: 7 * 86_400_000,
} as const;

export const RELATIVE_TIME_LOCALE = "en";

export const RELATIVE_TIME_STEPS: readonly RelativeTimeStep[] = [
  { unit: "second", ms: 1_000, below: 60 },
  { unit: "minute", ms: 60_000, below: 60 },
  { unit: "hour", ms: 3_600_000, below: 24 },
  { unit: "day", ms: 86_400_000, below: 7 },
  { unit: "week", ms: 604_800_000, below: 5 },
  { unit: "month", ms: 2_629_746_000, below: 12 },
  { unit: "year", ms: 31_556_952_000, below: Number.POSITIVE_INFINITY },
];
