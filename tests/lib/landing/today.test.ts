import { describe, expect, it } from "vitest";

import { HUE_EXCLUDED_BANDS, HUE_FALLBACK, LAUNCH_HUE_BAND } from "@/constants/landing/color";
import {
  allowedHues,
  dayOfYear,
  daysInYear,
  daysLeft,
  hueOfDay,
  isLaunchWeek,
  isLeapYear,
  localTimeToInstant,
  nextLocalSix,
  weekOfLife,
  yearPercent,
} from "@/lib/landing/today";
import { addDays, eachDateKeyOfYear } from "@/lib/utils/date";

const HOUR = 3_600_000;
const MINUTE = 60_000;

const inBand = (hue: number, [start, end]: readonly [number, number]) => hue >= start && hue <= end;

describe("year counters", () => {
  it("counts the sign for 10 December 2026", () => {
    expect(dayOfYear("2026-12-10")).toBe(344);
    expect(daysLeft("2026-12-10")).toBe(21);
    expect(yearPercent("2026-12-10")).toBe(94.2);
  });

  it("handles the first and last day of the year", () => {
    expect(dayOfYear("2026-01-01")).toBe(1);
    expect(daysLeft("2026-01-01")).toBe(364);
    expect(dayOfYear("2026-12-31")).toBe(365);
    expect(daysLeft("2026-12-31")).toBe(0);
    expect(yearPercent("2026-12-31")).toBe(100);
    expect(yearPercent("2027-01-01")).toBe(0.2);
  });

  it("handles leap years", () => {
    expect(isLeapYear(2024)).toBe(true);
    expect(isLeapYear(2100)).toBe(false);
    expect(isLeapYear(2000)).toBe(true);
    expect(daysInYear(2028)).toBe(366);
    expect(daysInYear(2026)).toBe(365);
    expect(dayOfYear("2028-12-31")).toBe(366);
    expect(daysLeft("2028-02-29")).toBe(306);
  });
});

describe("weekOfLife", () => {
  it("matches the life calendar's week count", () => {
    expect(weekOfLife("1996-05-14", "2026-12-10")).toEqual({ week: 1590, totalWeeks: 4680, left: 3090 });
  });

  it("starts at week 1 on the day of birth", () => {
    expect(weekOfLife("2026-12-10", "2026-12-10")).toEqual({ week: 1, totalWeeks: 4680, left: 4679 });
  });

  it("supports other lifespans and caps at the last week", () => {
    expect(weekOfLife("1990-01-01", "2026-01-01", 80)?.totalWeeks).toBe(4160);
    expect(weekOfLife("1900-01-01", "2026-12-10", 90)).toEqual({ week: 4680, totalWeeks: 4680, left: 0 });
  });

  it("rejects invalid or future birthdays", () => {
    expect(weekOfLife("2027-01-01", "2026-12-10")).toBeNull();
    expect(weekOfLife("1996-02-30", "2026-12-10")).toBeNull();
    expect(weekOfLife("not a date", "2026-12-10")).toBeNull();
    expect(weekOfLife("1996-05-14", "2026-12-10", 0)).toBeNull();
  });
});

describe("nextLocalSix", () => {
  it("counts to 06:00 later the same morning between 00:00 and 06:00", () => {
    expect(nextLocalSix(new Date("2026-12-10T00:00:00Z"), "UTC")).toBe(6 * HOUR);
    expect(nextLocalSix(new Date("2026-12-10T05:59:00Z"), "UTC")).toBe(MINUTE);
  });

  it("rolls over to tomorrow at and after 06:00", () => {
    expect(nextLocalSix(new Date("2026-12-10T06:00:00Z"), "UTC")).toBe(24 * HOUR);
    expect(nextLocalSix(new Date("2026-12-10T15:07:00Z"), "UTC")).toBe(14 * HOUR + 53 * MINUTE);
  });

  it("uses the visitor's time zone", () => {
    expect(nextLocalSix(new Date("2026-12-10T00:00:00Z"), "Asia/Kolkata")).toBe(30 * MINUTE);
    expect(nextLocalSix(new Date("2026-12-10T12:00:00Z"), "America/Los_Angeles")).toBe(2 * HOUR);
    expect(nextLocalSix(new Date("2026-12-10T20:00:00Z"), "America/Los_Angeles")).toBe(18 * HOUR);
  });

  it("crosses the end of the year", () => {
    expect(nextLocalSix(new Date("2026-12-31T23:30:00Z"), "UTC")).toBe(6 * HOUR + 30 * MINUTE);
  });

  it("handles daylight saving transitions", () => {
    expect(nextLocalSix(new Date("2026-03-08T05:00:00Z"), "America/New_York")).toBe(5 * HOUR);
    expect(nextLocalSix(new Date("2026-11-01T04:00:00Z"), "America/New_York")).toBe(7 * HOUR);
    expect(nextLocalSix(new Date("2026-03-28T12:00:00Z"), "Europe/London")).toBe(17 * HOUR);
    expect(localTimeToInstant("2026-03-29", 6, "Europe/London")).toBe(Date.UTC(2026, 2, 29, 5));
  });

  it("falls back to UTC for invalid time zones", () => {
    expect(nextLocalSix(new Date("2026-12-10T05:00:00Z"), "Mars/Olympus")).toBe(HOUR);
  });
});

describe("hueOfDay", () => {
  it("is deterministic", () => {
    expect(hueOfDay("2026-12-10")).toBe(hueOfDay("2026-12-10"));
    expect(hueOfDay("2026-12-10", false)).toBe(hueOfDay("2026-12-10", false));
  });

  it("never lands in an excluded band", () => {
    const keys = [...eachDateKeyOfYear(2026), ...eachDateKeyOfYear(2027), ...eachDateKeyOfYear(2028)];

    for (const key of keys) {
      const hue = hueOfDay(key);
      expect(HUE_EXCLUDED_BANDS.some((band) => inBand(hue, band))).toBe(false);
      if (isLaunchWeek(key)) {
        expect(inBand(hue, LAUNCH_HUE_BAND)).toBe(false);
      }
    }
  });

  it("skips the chartreuse band from 75 to 125 and the purple band from 250 to 320", () => {
    for (const launchWeek of [true, false]) {
      const hues = allowedHues(launchWeek);
      expect(hues.some((hue) => inBand(hue, [75, 125]))).toBe(false);
      expect(hues.some((hue) => inBand(hue, [250, 320]))).toBe(false);
      expect(hues).toContain(74);
      expect(hues).toContain(126);
    }
    expect(inBand(hueOfDay("2026-12-10"), [75, 125])).toBe(false);
  });

  it("skips the launch band only while the flag is on", () => {
    expect(allowedHues(true).some((hue) => inBand(hue, LAUNCH_HUE_BAND))).toBe(false);
    expect(allowedHues(false).some((hue) => inBand(hue, LAUNCH_HUE_BAND))).toBe(true);
    expect(isLaunchWeek("2026-12-10")).toBe(true);
    expect(isLaunchWeek("2027-01-16")).toBe(true);
    expect(isLaunchWeek("2027-01-17")).toBe(false);
  });

  it("changes noticeably from one day to the next", () => {
    let key = "2026-12-01";

    for (let day = 0; day < 60; day += 1) {
      const next = addDays(key, 1);
      const distance = Math.abs(hueOfDay(next) - hueOfDay(key));
      expect(Math.min(distance, 360 - distance)).toBeGreaterThanOrEqual(20);
      key = next;
    }
  });

  it("falls back to 145 for invalid keys", () => {
    expect(hueOfDay("")).toBe(HUE_FALLBACK);
    expect(hueOfDay("2026-02-30")).toBe(HUE_FALLBACK);
  });
});
