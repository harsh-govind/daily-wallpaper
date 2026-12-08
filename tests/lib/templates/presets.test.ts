import { describe, expect, it } from "vitest";

import { STYLE_PRESETS } from "@/constants/templates/presets";
import { isPresetActive, presetSwatch, presetValuesFor } from "@/lib/templates/presets";
import { findTemplateDefinition, templateFields } from "@/lib/templates/registry";

const cellFields = templateFields(findTemplateDefinition("year-progress")!);
const sunset = STYLE_PRESETS.find((preset) => preset.id === "sunset")!;

describe("style presets", () => {
  it("only use option values the fields allow", () => {
    for (const preset of STYLE_PRESETS) {
      for (const [key, value] of Object.entries(preset.values)) {
        const field = cellFields.find((candidate) => candidate.key === key);
        expect(field, `${preset.id}.${key}`).toBeDefined();

        if (field && "options" in field && field.options) {
          expect(field.options.map((option) => option.value), `${preset.id}.${key}`).toContain(value);
        }
      }
    }
  });

  it("skips keys the template doesn't have", () => {
    const fields = cellFields.filter((field) => field.key !== "shape");
    expect(presetValuesFor(sunset, fields)).not.toHaveProperty("shape");
  });

  it("detects the active preset", () => {
    const values = { ...presetValuesFor(sunset, cellFields), unrelated: "x" };
    expect(isPresetActive(sunset, cellFields, values)).toBe(true);
    expect(isPresetActive(sunset, cellFields, { ...values, grain: false })).toBe(false);
  });

  it("builds a swatch for every preset", () => {
    for (const preset of STYLE_PRESETS) {
      const swatch = presetSwatch(preset);
      expect(swatch.dots.length).toBeGreaterThan(0);
      expect(swatch.background).toMatch(/#|rgba|gradient/);
    }
  });
});
