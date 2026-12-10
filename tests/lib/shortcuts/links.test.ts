import { describe, expect, it } from "vitest";

import { shortcutRunUrl, shortcutSetupLinks } from "@/lib/shortcuts/links";

describe("shortcutRunUrl", () => {
  it("runs the named shortcut with the image link as text input", () => {
    const url = new URL(shortcutRunUrl("https://example.com/api/w/abc?x=1&y=2"));

    expect(url.protocol).toBe("shortcuts:");
    expect(url.searchParams.get("name")).toBe("wallpaper-garden");
    expect(url.searchParams.get("input")).toBe("text");
    expect(url.searchParams.get("text")).toBe("https://example.com/api/w/abc?x=1&y=2");
  });

  it("encodes the link so it survives the URL scheme", () => {
    expect(shortcutRunUrl("https://example.com/a b")).toContain("text=https%3A%2F%2Fexample.com%2Fa%20b");
  });
});

describe("shortcutSetupLinks", () => {
  it("builds install, activate and automation links for a saved wallpaper", () => {
    const links = shortcutSetupLinks(
      { origin: "https://garden.example", installUrl: "https://www.icloud.com/shortcuts/abc" },
      "352b6305-37cf-4eb5-bcbc-d34c93662267",
    );

    expect(links.install).toBe("https://www.icloud.com/shortcuts/abc");
    expect(new URL(links.activate).searchParams.get("text")).toBe(
      "https://garden.example/api/w/352b6305-37cf-4eb5-bcbc-d34c93662267",
    );
    expect(links.automate).toBe("shortcuts://create-automation");
  });
});
