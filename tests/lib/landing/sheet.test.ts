import { describe, expect, it } from "vitest";

import { SHEET_FEATURED_SLUGS } from "@/constants/landing/sheet";
import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { needsPhrase, templateNeeds } from "@/lib/landing/sections";
import {
  formatPercent,
  indexNumber,
  sheetCards,
  sheetDay,
  sheetSheets,
  stackScope,
  stackTimeline,
  stepSentence,
  stickyTop,
} from "@/lib/landing/sheet";
import { findTemplateDefinition } from "@/lib/templates/registry";

function needsFor(slug: string) {
  const definition = findTemplateDefinition(slug);

  if (!definition) {
    throw new Error(`missing template ${slug}`);
  }

  return templateNeeds(definition);
}

describe("sheet day", () => {
  it("describes a date as a calendar sheet", () => {
    expect(sheetDay("2026-12-16")).toEqual({
      key: "2026-12-16",
      day: 16,
      weekday: "Wednesday",
      weekdayShort: "Wed",
      month: "December",
      year: 2026,
      dayOfYear: 350,
      daysInYear: 365,
      percent: 95.8,
      stamp: "16.12.2026",
      longDate: "Wednesday 16 December",
    });
  });

  it("counts leap years and the first day", () => {
    expect(sheetDay("2028-12-31")).toMatchObject({ dayOfYear: 366, daysInYear: 366, percent: 100 });
    expect(sheetDay("2027-01-01")).toMatchObject({ day: 1, dayOfYear: 1, percent: 0.2 });
  });

  it("finds yesterday and tomorrow across a year boundary", () => {
    const sheets = sheetSheets("2027-01-01");

    expect(sheets.yesterday.key).toBe("2026-12-31");
    expect(sheets.yesterday.dayOfYear).toBe(365);
    expect(sheets.tomorrow.key).toBe("2027-01-02");
  });

  it("formats the percent with one decimal", () => {
    expect(formatPercent(95.8)).toBe("95.8");
    expect(formatPercent(100)).toBe("100.0");
  });
});

describe("template needs", () => {
  it("derives the needs from each definition", () => {
    expect(needsFor("life-calendar")).toEqual(["birthday"]);
    expect(needsFor("github")).toEqual(["GitHub username"]);
    expect(needsFor("year-progress")).toEqual([]);
    expect(needsFor("streak")).toEqual(["start date"]);
    expect(needsFor("countdown")).toEqual(["target date"]);
    expect(needsFor("month-calendar")).toEqual([]);
  });

  it("keeps brand casing and lowercases plain labels", () => {
    expect(needsPhrase("GitHub username")).toBe("GitHub username");
    expect(needsPhrase("Birthday")).toBe("birthday");
    expect(needsPhrase("Started on")).toBe("start date");
  });
});

describe("sheet cards", () => {
  it("builds a wall label for every featured template", () => {
    const cards = sheetCards({ definitions: TEMPLATE_DEFINITIONS, slugs: SHEET_FEATURED_SLUGS, todayKey: "2026-12-16" });

    expect(cards).toHaveLength(SHEET_FEATURED_SLUGS.length);
    expect(cards[0]).toMatchObject({ slug: "year-progress", href: "/templates/year-progress", needs: "Needs nothing" });
    expect(cards[0].image).toContain("date=2026-12-16");
    expect(cards.find((card) => card.slug === "github")?.needs).toBe("Needs: GitHub username");
  });

  it("skips unknown slugs", () => {
    expect(sheetCards({ definitions: TEMPLATE_DEFINITIONS, slugs: ["nope"], todayKey: "2026-12-16" })).toEqual([]);
  });

  it("numbers the index and joins step sentences", () => {
    expect(indexNumber(0)).toBe("01");
    expect(indexNumber(25)).toBe("26");
    expect(stepSentence([" One. ", "", "Two."])).toBe("One. Two.");
  });
});

describe("sheet stack", () => {
  it("pins short sheets at the top and tall sheets at their bottom edge", () => {
    expect(stickyTop(900, 600)).toBe(0);
    expect(stickyTop(900, 900)).toBe(0);
    expect(stickyTop(900, 2100)).toBe(-1200);
  });

  it("names one scroll timeline per sheet", () => {
    expect(stackTimeline(2)).toBe("--sheet-stack-2");
    expect(stackScope(3)).toBe("--sheet-stack-0, --sheet-stack-1, --sheet-stack-2");
  });
});
