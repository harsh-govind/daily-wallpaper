import { describe, expect, it } from "vitest";

import { DOT_GRID, SIGN_DAY_CHECK_SLACK_MS, SIGN_MIN_COLUMNS } from "@/constants/landing/sign";
import {
  daySignLines,
  moveRibbonIndex,
  msUntilLocalMidnight,
  nextSignCharacters,
  ribbonCell,
  ribbonDots,
  ribbonIndexAt,
  ribbonIndexAtPoint,
  ribbonLabel,
  ribbonLayout,
  ribbonReadout,
  ribbonValueText,
  signColumns,
  signText,
  weekMarkLabel,
  weekMarkStates,
  weekPosition,
} from "@/lib/landing/sign";

describe("daySignLines", () => {
  it("writes today as two lines", () => {
    expect(daySignLines("2026-12-10")).toEqual({ line1: "Day 344.", line2: "21 dots left." });
  });

  it("uses the singular for the last dot but one", () => {
    expect(daySignLines("2026-12-30")).toEqual({ line1: "Day 364.", line2: "1 dot left." });
  });

  it("ends the year at zero", () => {
    expect(daySignLines("2026-12-31")).toEqual({ line1: "Day 365.", line2: "0 dots left." });
    expect(daySignLines("2028-12-31")).toEqual({ line1: "Day 366.", line2: "0 dots left." });
  });

  it("starts a year with every dot ahead", () => {
    expect(daySignLines("2027-01-01")).toEqual({ line1: "Day 1.", line2: "364 dots left." });
  });
});

describe("sign layout", () => {
  it("joins the lines with a newline", () => {
    expect(signText({ line1: "Day 344.", line2: "21 dots left." })).toBe("Day 344.\n21 dots left.");
  });

  it("keeps a minimum column budget so the size does not jump", () => {
    expect(signColumns({ line1: "Day 344.", line2: "21 dots left." })).toBe(SIGN_MIN_COLUMNS);
    expect(signColumns({ line1: "Week 1,595.", line2: "3,085 to go." })).toBe(SIGN_MIN_COLUMNS);
  });

  it("grows the budget for a longer line", () => {
    expect(signColumns({ line1: "Counting down to.", line2: "x" })).toBe(17);
  });
});

describe("nextSignCharacters", () => {
  const today = { line1: "Day 344.", line2: "21 dots left." };

  it("resolves every visible character on first render with a stagger rank", () => {
    const characters = nextSignCharacters(null, today, true);
    const flat = characters.flat();

    expect(characters.map((line) => line.map((character) => character.char).join(""))).toEqual([
      today.line1,
      today.line2,
    ]);
    expect(flat.filter((character) => character.char === " ").every((character) => character.rank === null)).toBe(
      true,
    );
    expect(flat.map((character) => character.rank).filter((rank) => rank !== null)).toEqual(
      Array.from({ length: 18 }, (_, index) => index),
    );
    expect(new Set(flat.map((character) => character.key)).size).toBe(flat.length);
  });

  it("re-resolves only the characters that changed", () => {
    const first = nextSignCharacters(null, today, true);
    const next = nextSignCharacters(first, { line1: "Day 345.", line2: "20 dots left." }, true);

    expect(next[0][0]).toBe(first[0][0]);
    expect(next[0][6]).not.toBe(first[0][6]);
    expect(next[0][6]).toMatchObject({ char: "5", rank: 0 });
    expect(next[1][0]).toBe(first[1][0]);
    expect(next[1][1]).toMatchObject({ char: "0", rank: 1 });
    expect(next[1][1].key).not.toBe(first[1][1].key);
  });

  it("swaps characters without a rank when the change is a correction", () => {
    const first = nextSignCharacters(null, today, true);
    const corrected = nextSignCharacters(first, { line1: "Day 345.", line2: "20 dots left." }, false);

    expect(corrected[0][6]).toMatchObject({ char: "5", rank: null });
    expect(corrected[0][6].key).not.toBe(first[0][6].key);
  });

  it("handles lines that grow and shrink", () => {
    const first = nextSignCharacters(null, today, true);
    const week = nextSignCharacters(first, { line1: "Week 1,595.", line2: "3,085 to go." }, true);

    expect(week[0].map((character) => character.char).join("")).toBe("Week 1,595.");
    expect(week[1].map((character) => character.char).join("")).toBe("3,085 to go.");
    expect(week[0].length).toBe(11);
    expect(week[1].length).toBe(12);
  });
});

describe("msUntilLocalMidnight", () => {
  it("counts to the next local midnight plus a little slack", () => {
    expect(msUntilLocalMidnight(new Date(2026, 11, 10, 23, 59, 0))).toBe(60_000 + SIGN_DAY_CHECK_SLACK_MS);
  });
});

describe("week mark", () => {
  it("finds the Monday-first position", () => {
    expect(weekPosition("2026-12-07")).toBe(0);
    expect(weekPosition("2026-12-10")).toBe(3);
    expect(weekPosition("2026-12-13")).toBe(6);
  });

  it("marks past, today and future dots", () => {
    expect(weekMarkStates("2026-12-10")).toEqual(["past", "past", "past", "today", "future", "future", "future"]);
    expect(weekMarkStates("2026-12-07")[0]).toBe("today");
    expect(weekMarkStates("2026-12-13")[6]).toBe("today");
  });

  it("describes today in words", () => {
    expect(weekMarkLabel("2026-12-10")).toBe("This week, Monday to Sunday: today is Thursday, day 4 of 7.");
  });
});

describe("ribbon layout", () => {
  it("lays 2026 out as 53 Monday-first week columns", () => {
    expect(ribbonLayout("2026-12-10")).toEqual({ year: 2026, offset: 3, days: 365, columns: 53, todayIndex: 343 });
  });

  it("adds a 54th column for a leap year that starts on a Sunday", () => {
    expect(ribbonLayout("2040-06-01")).toMatchObject({ offset: 6, days: 366, columns: 54 });
  });

  it("maps every day to a cell and back", () => {
    const layout = ribbonLayout("2026-12-10");

    for (let index = 0; index < layout.days; index += 1) {
      const { column, row } = ribbonCell(layout, index);
      expect(ribbonIndexAt(layout, column, row)).toBe(index);
    }
  });

  it("leaves the cells outside the year empty", () => {
    const layout = ribbonLayout("2026-12-10");

    expect(ribbonIndexAt(layout, 0, 0)).toBeNull();
    expect(ribbonIndexAt(layout, 0, 2)).toBeNull();
    expect(ribbonIndexAt(layout, 0, 3)).toBe(0);
    expect(ribbonIndexAt(layout, 52, 4)).toBeNull();
    expect(ribbonIndexAt(layout, 53, 0)).toBeNull();
    expect(ribbonIndexAt(layout, -1, 0)).toBeNull();
    expect(ribbonIndexAt(layout, 10, 7)).toBeNull();
  });

  it("places 365 dots with today on the right cell", () => {
    const layout = ribbonLayout("2026-12-10");
    const dots = ribbonDots(layout);
    const today = dots[layout.todayIndex];

    expect(dots).toHaveLength(365);
    expect(today).toMatchObject({ column: 49, row: 3 });
    expect(today.cx).toBe(49 * DOT_GRID.pitch + DOT_GRID.pitch / 2);
    expect(today.cy).toBe(3 * DOT_GRID.pitch + DOT_GRID.pitch / 2);
  });

  it("finds a day from a pointer position at any rendered size", () => {
    const layout = ribbonLayout("2026-12-10");
    const width = 355.1;
    const height = (width * 7) / layout.columns;
    const pitch = width / layout.columns;

    expect(ribbonIndexAtPoint(layout, 49.5 * pitch, 3.5 * pitch, width, height)).toBe(343);
    expect(ribbonIndexAtPoint(layout, 49.95 * pitch, 3.05 * pitch, width, height)).toBe(343);
    expect(ribbonIndexAtPoint(layout, 0.5 * pitch, 0.5 * pitch, width, height)).toBeNull();
    expect(ribbonIndexAtPoint(layout, width + 1, 1, width, height)).toBeNull();
    expect(ribbonIndexAtPoint(layout, 1, 1, 0, 0)).toBeNull();
  });
});

describe("ribbon keyboard", () => {
  const layout = ribbonLayout("2026-12-10");

  it("moves by week across columns and by day down rows", () => {
    expect(moveRibbonIndex(layout, 343, "ArrowRight")).toBe(350);
    expect(moveRibbonIndex(layout, 343, "ArrowLeft")).toBe(336);
    expect(moveRibbonIndex(layout, 343, "ArrowDown")).toBe(344);
    expect(moveRibbonIndex(layout, 343, "ArrowUp")).toBe(342);
  });

  it("clamps to the year and jumps to its ends", () => {
    expect(moveRibbonIndex(layout, 2, "ArrowLeft")).toBe(0);
    expect(moveRibbonIndex(layout, 362, "ArrowRight")).toBe(364);
    expect(moveRibbonIndex(layout, 0, "ArrowUp")).toBe(0);
    expect(moveRibbonIndex(layout, 200, "Home")).toBe(0);
    expect(moveRibbonIndex(layout, 200, "End")).toBe(364);
  });

  it("ignores other keys", () => {
    expect(moveRibbonIndex(layout, 200, "Enter")).toBeNull();
    expect(moveRibbonIndex(layout, 200, "toString")).toBeNull();
  });
});

describe("ribbon copy", () => {
  const layout = ribbonLayout("2026-12-10");

  it("reads a hovered day in short form", () => {
    expect(ribbonReadout(layout, 341)).toBe("Tue 8 Dec · day 342");
    expect(ribbonReadout(layout, 272)).toBe("Wed 30 Sep · day 273");
    expect(ribbonReadout(layout, 0)).toBe("Thu 1 Jan · day 1");
  });

  it("reads a day in full for assistive tech", () => {
    expect(ribbonValueText(layout, 341)).toBe("Tuesday 8 December, day 342");
  });

  it("describes the whole year as a sentence", () => {
    expect(ribbonLabel(layout)).toBe(
      "2026 as 365 dots, one per day: 343 days gone, today is Thursday 10 December, day 344, and 21 to go.",
    );
  });
});
