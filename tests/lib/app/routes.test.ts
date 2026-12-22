import { describe, expect, it } from "vitest";

import { templateThumbnailPath, sampleImagePath, templateImagePath } from "@/lib/app/routes";

describe("template image routes", () => {
  it("keeps the plain template image path", () => {
    expect(templateImagePath("moon")).toBe("/api/templates/moon/v1");
  });

  it("adds a daily date key to thumbnails", () => {
    expect(templateThumbnailPath("moon", "iphone", "2026-12-10")).toBe(
      "/api/templates/moon/v1?sample=1&size=thumb&date=2026-12-10",
    );
    expect(templateThumbnailPath("moon", "iphone", "2026-12-11")).not.toBe(templateThumbnailPath("moon", "iphone", "2026-12-10"));
  });

  it("builds dated sample renders", () => {
    expect(sampleImagePath("year-progress", "2026-12-09")).toBe(
      "/api/templates/year-progress/v1?sample=1&date=2026-12-09",
    );
    expect(sampleImagePath("year-progress", "2026-12-09", { model: "iphone16pro", size: "thumb" })).toBe(
      "/api/templates/year-progress/v1?model=iphone16pro&size=thumb&sample=1&date=2026-12-09",
    );
  });
});
