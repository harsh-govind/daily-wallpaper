import { describe, expect, it } from "vitest";

import {
  addDays,
  addMonths,
  dateKeyInTimeZone,
  dayOfYear,
  daysBetween,
  eachDateKeyBetween,
  endOfMonth,
  isDateKey,
  isValidTimeZone,
  startOfWeek,
} from "@/lib/utils/date";

describe("date keys", () => {
  it("validates date keys", () => {
    expect(isDateKey("2026-02-28")).toBe(true);
    expect(isDateKey("2026-2-28")).toBe(false);
    expect(isDateKey("2026-02-30")).toBe(false);
    expect(isDateKey("2026-13-01")).toBe(false);
    expect(isDateKey("2026-12-32")).toBe(false);
  });

  it("adds days across month and year boundaries", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2024-03-01", -1)).toBe("2024-02-29");
  });

  it("clamps month arithmetic to the end of shorter months", () => {
    expect(addMonths("2026-01-31", 1)).toBe("2026-02-28");
  });

  it("counts days between keys", () => {
    expect(daysBetween("2026-01-01", "2026-12-31")).toBe(364);
    expect(eachDateKeyBetween("2026-01-30", "2026-02-02")).toEqual([
      "2026-01-30",
      "2026-01-31",
      "2026-02-01",
      "2026-02-02",
    ]);
  });

  it("finds calendar positions", () => {
    expect(dayOfYear("2026-12-31")).toBe(365);
    expect(endOfMonth("2028-02-10")).toBe("2028-02-29");
    expect(startOfWeek("2026-12-10", 1)).toBe("2026-12-07");
  });
});

describe("time zones", () => {
  it("rejects unknown zones", () => {
    expect(isValidTimeZone("Asia/Kolkata")).toBe(true);
    expect(isValidTimeZone("Mars/Base")).toBe(false);
    expect(isValidTimeZone(null)).toBe(false);
  });

  it("resolves the local date in a zone", () => {
    const instant = new Date("2026-12-08T20:00:00Z");
    expect(dateKeyInTimeZone(instant, "Asia/Kolkata")).toBe("2026-12-09");
    expect(dateKeyInTimeZone(instant, "America/Los_Angeles")).toBe("2026-12-08");
  });
});
