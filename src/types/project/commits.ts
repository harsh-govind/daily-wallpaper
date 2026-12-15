export type RecentCommit = {
  sha: string;
  shortSha: string;
  subject: string;
  url: string;
  date: string;
};

export type TimedCommit = RecentCommit & {
  ago: string;
};

export type CommitTimeline = {
  thisWeek: boolean;
  items: TimedCommit[];
};

export type RelativeTimeStep = {
  unit: Intl.RelativeTimeFormatUnit;
  ms: number;
  below: number;
};

export type GithubCommitPayload = {
  sha?: unknown;
  html_url?: unknown;
  commit?: {
    message?: unknown;
    author?: { date?: unknown } | null;
    committer?: { date?: unknown } | null;
  } | null;
};
