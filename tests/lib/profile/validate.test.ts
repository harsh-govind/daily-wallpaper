import { describe, expect, it } from "vitest";

import { PROFILE_ERRORS } from "@/constants/profile/profile";
import { parseProfileUpdate } from "@/lib/profile/validate";

describe("parseProfileUpdate", () => {
  it("normalizes the model id and keeps nulls for auto", () => {
    expect(parseProfileUpdate({ defaultModel: "iPhone 16 Pro", timeZone: null })).toEqual({
      ok: true,
      value: { defaultModel: "iphone16pro", timeZone: null },
    });
  });

  it("only applies the time zone to all wallpapers when explicitly true", () => {
    const result = parseProfileUpdate({ timeZone: "UTC", applyTimeZoneToAll: "yes" });

    expect(result).toEqual({ ok: true, value: { timeZone: "UTC" } });
  });

  it.each([
    [{ name: "" }, PROFILE_ERRORS.invalidName],
    [{ defaultModel: "pixel" }, PROFILE_ERRORS.invalidModel],
    [{ timeZone: "Nowhere/City" }, PROFILE_ERRORS.invalidTimeZone],
    [[], PROFILE_ERRORS.invalidBody],
  ])("rejects %j", (body, error) => {
    expect(parseProfileUpdate(body)).toEqual({ ok: false, error });
  });
});
