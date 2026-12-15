import { describe, expect, it } from "vitest";

import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import {
  curlTemplateUrl,
  currentMinute,
  formatCountdown,
  needsFact,
  needsPhrase,
  ordinal,
  stepSentence,
  templateNeeds,
  trailingSpan,
  wallDate,
  yearBar,
} from "@/lib/landing/sections";
import { findTemplateDefinition } from "@/lib/templates/registry";

const MINUTE = 60_000;
const HOUR = 3_600_000;

function factFor(slug: string) {
  const definition = findTemplateDefinition(slug);

  if (!definition) {
    throw new Error(`missing template ${slug}`);
  }

  return needsFact(definition);
}

describe("needs facts", () => {
  it("derives the facts from each definition", () => {
    expect(factFor("life-calendar")).toBe("needs: birthday");
    expect(factFor("github")).toBe("needs: GitHub username");
    expect(factFor("year-progress")).toBe("needs: nothing");
    expect(factFor("moon")).toBe("needs: nothing");
    expect(factFor("streak")).toBe("needs: start date");
    expect(factFor("time-together")).toBe("needs: their birthday");
    expect(factFor("countdown")).toBe("needs: target date");
    expect(factFor("daylight")).toBe("needs: city");
    expect(factFor("dev-activity")).toBe("needs: GitHub username");
    expect(factFor("birthdays")).toBe("needs: birthdays");
    expect(factFor("team-hours")).toBe("needs: cities or time zones");
  });

  it("ignores optional inputs with empty samples", () => {
    expect(factFor("month-calendar")).toBe("needs: nothing");
    expect(factFor("daily-pattern")).toBe("needs: nothing");
    expect(factFor("goal-pace")).toBe("needs: nothing");
  });

  it("gives every template a fact", () => {
    for (const definition of TEMPLATE_DEFINITIONS) {
      expect(needsFact(definition)).toMatch(/^needs: \S/);
      expect(templateNeeds(definition).every((phrase) => phrase.length > 0)).toBe(true);
    }
  });

  it("keeps brand casing and lowercases plain labels", () => {
    expect(needsPhrase("GitHub username")).toBe("GitHub username");
    expect(needsPhrase("Birthday")).toBe("birthday");
    expect(needsPhrase("Started on")).toBe("start date");
  });
});

describe("contact sheet helpers", () => {
  it("writes the live date in British order", () => {
    expect(wallDate("2026-12-10")).toBe("Thursday 10 December");
    expect(wallDate("2027-01-01")).toBe("Friday 1 January");
  });

  it("writes ordinals for the invitation cell", () => {
    expect(ordinal(27)).toBe("27th");
    expect(ordinal(21)).toBe("21st");
    expect(ordinal(22)).toBe("22nd");
    expect(ordinal(23)).toBe("23rd");
    expect(ordinal(11)).toBe("11th");
    expect(ordinal(112)).toBe("112th");
  });

  it("fills the rest of the last row", () => {
    expect(trailingSpan(26, 6)).toBe(4);
    expect(trailingSpan(26, 3)).toBe(1);
    expect(trailingSpan(26, 2)).toBe(2);
    expect(trailingSpan(24, 6)).toBe(6);
  });
});

describe("year bar", () => {
  it("matches the sign-off copy for 10 December 2026", () => {
    expect(yearBar("2026-12-10")).toBe("2026 is 94.2% complete ▓▓▓▓▓▓▓▓▓▓▓▓▓▓░");
  });

  it("is empty on 1 January and full on 31 December", () => {
    expect(yearBar("2027-01-01")).toBe("2027 is 0.2% complete ░░░░░░░░░░░░░░░");
    expect(yearBar("2026-12-31")).toBe("2026 is 100% complete ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓");
  });

  it("counts leap years", () => {
    expect(yearBar("2028-06-30")).toBe("2028 is 49.7% complete ▓▓▓▓▓▓▓░░░░░░░░");
    expect(yearBar("2028-07-01")).toBe("2028 is 50% complete ▓▓▓▓▓▓▓░░░░░░░░");
  });
});

describe("countdown", () => {
  it("formats hours and minutes", () => {
    expect(formatCountdown(14 * HOUR + 53 * MINUTE)).toBe("14h 53m");
    expect(formatCountdown(24 * HOUR)).toBe("24h 0m");
  });

  it("rounds a part-minute up and drops empty hours", () => {
    expect(formatCountdown(14 * HOUR + 52 * MINUTE + 30_000)).toBe("14h 53m");
    expect(formatCountdown(53 * MINUTE)).toBe("53m");
    expect(formatCountdown(1)).toBe("1m");
    expect(formatCountdown(-5)).toBe("0m");
  });
});

describe("shortcut and setup copy helpers", () => {
  it("builds a readable public curl URL", () => {
    expect(curlTemplateUrl("year-progress", "Asia/Kolkata")).toBe(
      "https://dailywallpaper.xyz/api/templates/year-progress/v1?tz=Asia/Kolkata",
    );
    expect(curlTemplateUrl("year-progress", "Etc/GMT+5")).toBe(
      "https://dailywallpaper.xyz/api/templates/year-progress/v1?tz=Etc/GMT%2B5",
    );
  });

  it("joins step sentences and drops blanks", () => {
    expect(stepSentence(["Scan to start.", " Tap Allow. ", ""])).toBe("Scan to start. Tap Allow.");
  });

  it("floors an instant to its minute", () => {
    expect(currentMinute(Date.UTC(2026, 11, 10, 9, 7, 59))).toBe(Date.UTC(2026, 11, 10, 9, 7) / MINUTE);
  });
});
