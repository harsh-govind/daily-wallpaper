import { describe, expect, it } from "vitest";

import { computeActivityStats } from "@/lib/templates/activity";
import { eachDateKeyBetween } from "@/lib/utils/date";

const dates = eachDateKeyBetween("2026-12-01", "2026-12-10");

function counts(entries: Record<string, number>) {
  return new Map(Object.entries(entries));
}

describe("computeActivityStats", () => {
  it("counts the current streak up to today", () => {
    const stats = computeActivityStats(
      dates,
      counts({ "2026-12-06": 1, "2026-12-07": 2, "2026-12-08": 3 }),
      "2026-12-08",
    );

    expect(stats.currentStreak).toBe(3);
    expect(stats.longestStreak).toBe(3);
    expect(stats.total).toBe(6);
    expect(stats.bestDay).toEqual({ date: "2026-12-08", count: 3 });
  });

  it("keeps the streak alive when today has no activity yet", () => {
    const stats = computeActivityStats(dates, counts({ "2026-12-06": 1, "2026-12-07": 1 }), "2026-12-08");

    expect(stats.currentStreak).toBe(2);
  });

  it("breaks the streak on a missed past day", () => {
    const stats = computeActivityStats(
      dates,
      counts({ "2026-12-01": 1, "2026-12-02": 1, "2026-12-03": 1, "2026-12-05": 1 }),
      "2026-12-06",
    );

    expect(stats.currentStreak).toBe(1);
    expect(stats.longestStreak).toBe(3);
    expect(stats.activeDays).toBe(4);
  });

  it("ignores future dates", () => {
    const stats = computeActivityStats(dates, counts({ "2026-12-09": 5 }), "2026-12-08");

    expect(stats.total).toBe(0);
    expect(stats.average).toBe(0);
  });
});
