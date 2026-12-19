import { describe, expect, it } from "vitest";

import { deviceImagePath, iphoneLinkPath } from "@/lib/app/routes";
import { desktopLink, displayedActiveId, displayedActiveIds, personalLink, shortcutRunUrl, shortcutSetupLinks } from "@/lib/shortcuts/links";

const KEY = "352b6305-37cf-4eb5-bcbc-d34c93662267";

describe("shortcutRunUrl", () => {
  it("runs the named shortcut without any input", () => {
    const url = new URL(shortcutRunUrl());

    expect(url.protocol).toBe("shortcuts:");
    expect(url.searchParams.get("name")).toBe("Daily Wallpaper");
    expect(url.searchParams.has("input")).toBe(false);
    expect(shortcutRunUrl()).toBe("shortcuts://run-shortcut?name=Daily%20Wallpaper");
  });
});

describe("personalLink", () => {
  it("points at the device image route", () => {
    expect(deviceImagePath(KEY)).toBe(`/api/d/${KEY}`);
    expect(personalLink("https://daily.example", KEY)).toBe(`https://daily.example/api/d/${KEY}`);
  });
});

describe("shortcutSetupLinks", () => {
  it("builds install, personal, phone, run and automation links", () => {
    const links = shortcutSetupLinks(
      { origin: "https://daily.example", installUrl: "https://www.icloud.com/shortcuts/abc" },
      KEY,
    );

    expect(links.install).toBe("https://www.icloud.com/shortcuts/abc");
    expect(links.personal).toBe(`https://daily.example/api/d/${KEY}`);
    expect(links.phone).toBe(`https://daily.example${iphoneLinkPath(KEY)}`);
    expect(links.phone).toBe(`https://daily.example/iphone/${KEY}`);
    expect(links.run).toBe("shortcuts://run-shortcut?name=Daily%20Wallpaper");
    expect(links.automate).toBe("shortcuts://create-automation");
  });
});

describe("displayedActiveId", () => {
  it("keeps the chosen wallpaper when it still exists", () => {
    expect(displayedActiveId("b", ["a", "b", "c"])).toBe("b");
  });

  it("falls back to the most recently updated wallpaper", () => {
    expect(displayedActiveId(null, ["a", "b"])).toBe("a");
    expect(displayedActiveId("gone", ["a", "b"])).toBe("a");
  });

  it("returns null without wallpapers", () => {
    expect(displayedActiveId(null, [])).toBeNull();
  });
});

describe("desktop links", () => {
  it("builds the desktop link next to the iPhone link", () => {
    expect(desktopLink("https://example.com", "abc")).toBe("https://example.com/api/d/abc/desktop");
  });

  it("marks one active wallpaper per screen", () => {
    const wallpapers = [
      { id: "p1", kind: "iphone" as const },
      { id: "d1", kind: "desktop" as const },
      { id: "d2", kind: "desktop" as const },
    ];

    expect(displayedActiveIds({ activeWallpaperId: null, activeDesktopWallpaperId: "d2" }, wallpapers)).toEqual(["p1", "d2"]);
    expect(displayedActiveIds(null, wallpapers)).toEqual(["p1", "d1"]);
    expect(displayedActiveIds(null, [{ id: "p1", kind: "iphone" }])).toEqual(["p1"]);
  });
});
