import { describe, expect, it } from "vitest";

import { HERO_SLUGS, HOW_PICK_SLUGS, HOW_PRESET_IDS } from "@/constants/landing/home";
import { STYLE_PRESETS } from "@/constants/templates/presets";
import { heroCountdown, heroDays } from "@/lib/landing/home";
import { findTemplateDefinition } from "@/lib/templates/registry";

describe("hero days", () => {
  it("finds yesterday and tomorrow across a year boundary", () => {
    expect(heroDays("2027-01-01")).toEqual([
      { id: "yesterday", label: "Yesterday", key: "2026-12-31", longDate: "Thursday, December 31" },
      { id: "today", label: "Today", key: "2027-01-01", longDate: "Friday, January 1" },
      { id: "tomorrow", label: "Tomorrow", key: "2027-01-02", longDate: "Saturday, January 2" },
    ]);
  });
});

describe("hero countdown", () => {
  it("stays on fixed dates so the days left change with the day", () => {
    expect(heroCountdown("2026-12-22")).toEqual({ start: "2026-11-22", target: "2027-02-20" });
  });
});

describe("landing picks", () => {
  it("only features templates and presets that exist", () => {
    for (const slug of [...HOW_PICK_SLUGS, ...Object.values(HERO_SLUGS)]) {
      expect(findTemplateDefinition(slug), slug).not.toBeNull();
    }

    for (const id of HOW_PRESET_IDS) {
      expect(STYLE_PRESETS.some((preset) => preset.id === id), id).toBe(true);
    }
  });
});
