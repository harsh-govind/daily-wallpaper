import { describe, expect, it } from "vitest";
import { HUE_EXCLUDED_BANDS, HUE_FALLBACK, LAUNCH_HUE_BAND } from "@/constants/landing/color";
import { allowedHues, hueOfDay, isLaunchWeek, weekOfLife } from "@/lib/landing/today";
import { addDays, eachDateKeyOfYear } from "@/lib/utils/date";


const inBand = (hue: number, [start, end]: readonly [number, number]) => hue >= start && hue <= end;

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
