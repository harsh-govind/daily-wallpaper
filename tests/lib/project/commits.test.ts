import { describe, expect, it } from "vitest";

import { commitTimeline, parseRecentCommits, relativeTime, shippedWithin } from "@/lib/project/commits";

const NOW = new Date("2026-12-10T12:00:00Z");

function commit(sha: string, message: string, date: string) {
  return {
    sha,
    html_url: `https://github.com/harsh-govind/daily-wallpaper/commit/${sha}`,
    commit: { message, author: { date }, committer: { date } },
  };
}

describe("parseRecentCommits", () => {
  it("keeps the subject line, short sha and date", () => {
    const commits = parseRecentCommits([
      commit("4926584abcdef", "Show popular templates first\n\nLonger body", "2026-12-09T08:00:00Z"),
    ]);

    expect(commits).toEqual([
      {
        sha: "4926584abcdef",
        shortSha: "4926584",
        subject: "Show popular templates first",
        url: "https://github.com/harsh-govind/daily-wallpaper/commit/4926584abcdef",
        date: "2026-12-09T08:00:00Z",
      },
    ]);
  });

  it("drops malformed entries and caps the count", () => {
    const commits = parseRecentCommits([
      null,
      { sha: 1 },
      commit("a1", "", "2026-12-09T08:00:00Z"),
      commit("a2", "Two", "not a date"),
      commit("a3", "Three", "2026-12-08T08:00:00Z"),
      commit("a4", "Four", "2026-12-07T08:00:00Z"),
      commit("a5", "Five", "2026-12-06T08:00:00Z"),
      commit("a6", "Six", "2026-12-05T08:00:00Z"),
    ]);

    expect(commits.map((entry) => entry.subject)).toEqual(["Three", "Four", "Five"]);
  });

  it("returns nothing for a GitHub error body", () => {
    expect(parseRecentCommits({ message: "API rate limit exceeded" })).toEqual([]);
    expect(parseRecentCommits(undefined)).toEqual([]);
  });
});

describe("relativeTime", () => {
  it("speaks in the largest whole unit", () => {
    expect(relativeTime("2026-12-10T11:59:30Z", NOW)).toBe("30 seconds ago");
    expect(relativeTime("2026-12-10T11:15:00Z", NOW)).toBe("45 minutes ago");
    expect(relativeTime("2026-12-10T07:00:00Z", NOW)).toBe("5 hours ago");
    expect(relativeTime("2026-12-09T06:00:00Z", NOW)).toBe("yesterday");
    expect(relativeTime("2026-12-07T12:00:00Z", NOW)).toBe("3 days ago");
    expect(relativeTime("2026-11-19T12:00:00Z", NOW)).toBe("3 weeks ago");
    expect(relativeTime("2026-12-10T12:00:00Z", NOW)).toBe("now");
  });
});

describe("shippedWithin", () => {
  it("is true only when every commit is from the last 7 days", () => {
    const recent = parseRecentCommits([
      commit("b1", "One", "2026-12-09T08:00:00Z"),
      commit("b2", "Two", "2026-12-04T08:00:00Z"),
    ]);
    const older = parseRecentCommits([
      commit("c1", "One", "2026-12-09T08:00:00Z"),
      commit("c2", "Two", "2026-11-20T08:00:00Z"),
    ]);

    expect(shippedWithin(recent, NOW)).toBe(true);
    expect(shippedWithin(older, NOW)).toBe(false);
    expect(shippedWithin([], NOW)).toBe(false);
  });
});

describe("commitTimeline", () => {
  it("adds relative dates and the this-week flag", () => {
    const timeline = commitTimeline(
      parseRecentCommits([commit("d1", "Ship the sign-off", "2026-12-08T12:00:00Z")]),
      NOW,
    );

    expect(timeline.thisWeek).toBe(true);
    expect(timeline.items[0]).toMatchObject({ subject: "Ship the sign-off", ago: "2 days ago", shortSha: "d1" });
  });
});
