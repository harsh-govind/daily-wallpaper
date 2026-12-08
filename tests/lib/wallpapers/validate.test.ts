import { describe, expect, it } from "vitest";

import { MAX_OPTIONS_BYTES, SAVED_ERRORS } from "@/constants/wallpapers/saved";
import { parseSavedInput, parseSavedUpdate } from "@/lib/wallpapers/validate";

const valid = { name: " Year ", templateSlug: "year-progress", timeZone: "UTC", options: { model: "iphone16pro" } };

describe("parseSavedInput", () => {
  it("accepts and trims a valid wallpaper", () => {
    const result = parseSavedInput(valid);

    expect(result.ok).toBe(true);
    expect(result.ok && result.value.name).toBe("Year");
  });

  it("drops option keys the template doesn't define", () => {
    const result = parseSavedInput({ ...valid, options: { model: "iphone16pro", injected: "x" } });

    expect(result.ok && result.value.options).toEqual({ model: "iphone16pro" });
  });

  it.each([
    [{ ...valid, name: "   " }, SAVED_ERRORS.invalidName],
    [{ ...valid, templateSlug: "nope" }, SAVED_ERRORS.unknownTemplate],
    [{ ...valid, timeZone: "Mars/Base" }, SAVED_ERRORS.invalidTimeZone],
    [{ ...valid, options: { model: 1 } }, SAVED_ERRORS.invalidBody],
    [{ ...valid, options: { model: "x".repeat(MAX_OPTIONS_BYTES) } }, SAVED_ERRORS.optionsTooLarge],
    [null, SAVED_ERRORS.invalidBody],
  ])("rejects %j", (body, error) => {
    expect(parseSavedInput(body)).toEqual({ ok: false, error });
  });
});

describe("parseSavedUpdate", () => {
  it("accepts a rename on its own", () => {
    const result = parseSavedUpdate({ name: "New name" });

    expect(result).toEqual({ ok: true, value: { name: "New name" } });
  });
});
