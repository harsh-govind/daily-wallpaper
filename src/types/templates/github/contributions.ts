export type RawContributionDay = {
  date: string;
  count: number;
  level: number;
};

export type ContributionDay = RawContributionDay & {
  isFuture: boolean;
};
