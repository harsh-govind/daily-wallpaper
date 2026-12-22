import { describe, expect, it, vi } from "vitest";

import { describeShortcutPrompt } from "@/constants/shortcuts/setup";
import { deviceImagePath, iphoneLinkPath } from "@/lib/app/routes";
import { shortcutInstallUrls } from "@/lib/shortcuts/config";
import { detectIosGeneration } from "@/lib/shortcuts/ios-version";
import {
  desktopLink,
  displayedActiveId,
  displayedActiveIds,
  personalLink,
  phoneSetupLink,
  shortcutOpenUrl,
  shortcutRunUrl,
} from "@/lib/shortcuts/links";

const KEY = "352b6305-37cf-4eb5-bcbc-d34c93662267";

describe("shortcutRunUrl", () => {
  it("runs the named shortcut without any input", () => {
    const url = new URL(shortcutRunUrl("v1"));

    expect(url.protocol).toBe("shortcuts:");
    expect(url.searchParams.get("name")).toBe("Daily Wallpaper");
    expect(url.searchParams.has("input")).toBe(false);
    expect(shortcutRunUrl("v1")).toBe("shortcuts://run-shortcut?name=Daily%20Wallpaper");
    expect(shortcutRunUrl("v2")).toBe("shortcuts://run-shortcut?name=Daily%20Wallpaper%20(V2)");
  });
});

describe("personalLink", () => {
  it("points at the device image route", () => {
    expect(deviceImagePath(KEY)).toBe(`/api/d/${KEY}`);
    expect(personalLink("https://daily.example", KEY)).toBe(`https://daily.example/api/d/${KEY}`);
  });
});

describe("phone setup", () => {
  it("puts one page behind the setup code", () => {
    expect(phoneSetupLink("https://daily.example", KEY)).toBe(`https://daily.example${iphoneLinkPath(KEY)}`);
    expect(phoneSetupLink("https://daily.example", KEY)).toBe(`https://daily.example/iphone/${KEY}`);
    expect(shortcutOpenUrl("v2")).toBe("shortcuts://open-shortcut?name=Daily%20Wallpaper%20(V2)");
  });

  it("keeps the first shortcut on its original address", () => {
    vi.stubEnv("SHORTCUT_ICLOUD_URL", "");
    vi.stubEnv("SHORTCUT_V2_ICLOUD_URL", "");

    expect(shortcutInstallUrls("https://daily.example")).toEqual({
      v1: "https://daily.example/api/shortcut",
      v2: "https://daily.example/api/shortcut/v2",
    });

    vi.unstubAllEnvs();
  });

  it("puts the personal link in the description", () => {
    const link = personalLink("https://daily.example", KEY);
    expect(describeShortcutPrompt(link)).toContain(`${link}\n`);
  });
});

describe("detectIosGeneration", () => {
  const safari = (version: string) =>
    `Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/${version} Mobile/15E148 Safari/604.1`;
  const chrome = (system: string) =>
    `Mozilla/5.0 (iPhone; CPU iPhone OS ${system} like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/140.0.0.0 Mobile/15E148 Safari/604.1`;

  it("reads the version Safari reports", () => {
    expect(detectIosGeneration(safari("27.2"))).toBe("current");
    expect(detectIosGeneration(safari("26.4"))).toBe("earlier");
  });

  it("only trusts the system version below the frozen one", () => {
    expect(detectIosGeneration(chrome("17_5"))).toBe("earlier");
    expect(detectIosGeneration(chrome("18_7"))).toBe("current");
    expect(detectIosGeneration(null)).toBe("current");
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
