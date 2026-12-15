import { RECENT_COMMITS, RELATIVE_TIME_LOCALE, RELATIVE_TIME_STEPS } from "@/constants/project/commits";
import type { CommitTimeline, GithubCommitPayload, RecentCommit } from "@/types/project/commits";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parseCommit(entry: unknown): RecentCommit | null {
  if (!isRecord(entry)) {
    return null;
  }

  const { sha, html_url: url, commit } = entry as GithubCommitPayload;
  const message = commit?.message;
  const date = commit?.committer?.date ?? commit?.author?.date;

  if (typeof sha !== "string" || typeof url !== "string" || typeof message !== "string" || typeof date !== "string") {
    return null;
  }

  const subject = message.split("\n")[0].trim();

  if (!subject || Number.isNaN(Date.parse(date))) {
    return null;
  }

  return { sha, shortSha: sha.slice(0, RECENT_COMMITS.shortShaLength), subject, url, date };
}

export function parseRecentCommits(payload: unknown, count: number = RECENT_COMMITS.count): RecentCommit[] {
  if (!Array.isArray(payload)) {
    return [];
  }

  return payload
    .map(parseCommit)
    .filter((commit): commit is RecentCommit => commit !== null)
    .slice(0, count);
}

export function relativeTime(iso: string, now: Date) {
  const elapsed = Date.parse(iso) - now.getTime();
  const format = new Intl.RelativeTimeFormat(RELATIVE_TIME_LOCALE, { numeric: "auto" });
  const step =
    RELATIVE_TIME_STEPS.find(({ ms, below }) => Math.abs(elapsed) / ms < below) ??
    RELATIVE_TIME_STEPS[RELATIVE_TIME_STEPS.length - 1];

  return format.format(Math.trunc(elapsed / step.ms) || 0, step.unit);
}

export function shippedWithin(commits: RecentCommit[], now: Date, windowMs: number = RECENT_COMMITS.recentWindowMs) {
  const cutoff = now.getTime() - windowMs;

  return commits.length > 0 && commits.every((commit) => Date.parse(commit.date) >= cutoff);
}

export function commitTimeline(commits: RecentCommit[], now: Date = new Date()): CommitTimeline {
  return {
    thisWeek: shippedWithin(commits, now),
    items: commits.map((commit) => ({ ...commit, ago: relativeTime(commit.date, now) })),
  };
}
