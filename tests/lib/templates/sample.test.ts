import { describe, expect, it } from "vitest";

import { resolveSampleToday } from "@/lib/templates/sample";

describe("resolveSampleToday", () => {
  it("honours a date within seven days for sample renders", () => {
    expect(resolveSampleToday("2026-12-09", "2026-12-10", true)).toBe("2026-12-09");
    expect(resolveSampleToday("2026-12-03", "2026-12-10", true)).toBe("2026-12-03");
    expect(resolveSampleToday("2026-12-17", "2026-12-10", true)).toBe("2026-12-17");
    expect(resolveSampleToday("2027-01-01", "2026-12-31", true)).toBe("2027-01-01");
  });

  it("ignores dates outside the window", () => {
    expect(resolveSampleToday("2026-12-02", "2026-12-10", true)).toBe("2026-12-10");
    expect(resolveSampleToday("2026-12-18", "2026-12-10", true)).toBe("2026-12-10");
  });

  it("ignores the date for non-sample renders and invalid input", () => {
    expect(resolveSampleToday("2026-12-09", "2026-12-10", false)).toBe("2026-12-10");
    expect(resolveSampleToday(null, "2026-12-10", true)).toBe("2026-12-10");
    expect(resolveSampleToday("2026-13-01", "2026-12-10", true)).toBe("2026-12-10");
    expect(resolveSampleToday("yesterday", "2026-12-10", true)).toBe("2026-12-10");
  });
});
