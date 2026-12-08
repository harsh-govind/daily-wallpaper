import { describe, expect, it } from "vitest";

import { describeClient, formatDuration, isSuccessStatus } from "@/lib/wallpapers/format";
import { savedOptionsFromQuery, savedOptionsKey, savedOptionsToParams } from "@/lib/wallpapers/options";

describe("describeClient", () => {
  it("labels missing and unknown agents", () => {
    expect(describeClient(null)).toBe("Unknown");
    expect(describeClient("curl/8.0")).not.toBe("Unknown");
  });

  it("keeps an already stored label as is", () => {
    const label = describeClient("curl/8.0");
    expect(describeClient(label)).toBe(label);
  });
});

describe("format helpers", () => {
  it("formats durations", () => {
    expect(formatDuration(250)).toBe("250 ms");
    expect(formatDuration(1500)).toBe("1.5 s");
  });

  it("treats 2xx as success", () => {
    expect(isSuccessStatus(200)).toBe(true);
    expect(isSuccessStatus(429)).toBe(false);
    expect(isSuccessStatus(null)).toBe(false);
  });
});

describe("saved options", () => {
  it("strips the time zone from a studio query and restores it for rendering", () => {
    const options = savedOptionsFromQuery("model=iphone16pro&tz=UTC&color=red");

    expect(options).toEqual({ model: "iphone16pro", color: "red" });
    expect(savedOptionsToParams(options, "Asia/Kolkata").get("tz")).toBe("Asia/Kolkata");
  });

  it("builds an order independent key", () => {
    expect(savedOptionsKey({ a: "1", b: "2" })).toBe(savedOptionsKey({ b: "2", a: "1" }));
  });
});
