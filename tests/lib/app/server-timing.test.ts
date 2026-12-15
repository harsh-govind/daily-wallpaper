import { describe, expect, it } from "vitest";

import { formatServerTiming, readServerTiming } from "@/lib/app/server-timing";

describe("server timing", () => {
  it("formats a rounded render duration", () => {
    expect(formatServerTiming(83.6)).toBe("render;dur=84");
    expect(formatServerTiming(-3)).toBe("render;dur=0");
    expect(formatServerTiming(12, "db")).toBe("db;dur=12");
  });

  it("reads the render metric from a header", () => {
    expect(readServerTiming("render;dur=84")).toBe(84);
    expect(readServerTiming("cache;desc=hit, render;dur=12.5;desc=\"satori\"")).toBe(12.5);
    expect(readServerTiming("db;dur=4", "db")).toBe(4);
  });

  it("returns null when the metric is missing", () => {
    expect(readServerTiming(null)).toBeNull();
    expect(readServerTiming("")).toBeNull();
    expect(readServerTiming("cache;desc=hit")).toBeNull();
    expect(readServerTiming("render")).toBeNull();
    expect(readServerTiming("render;dur=abc")).toBeNull();
  });
});
