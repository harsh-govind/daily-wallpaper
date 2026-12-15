import { describe, expect, it } from "vitest";

import { HERO_SAMPLE_INTENT } from "@/constants/landing/hero";
import { PALETTES } from "@/constants/wallpaper/palettes";
import {
  deviceFrameStyle,
  formatFactDate,
  guessIphoneModel,
  heroIntentFrom,
  heroRenderUrl,
  intentFactValue,
  isSameIntent,
  paletteSignal,
  readableDeviceLabel,
  requestLineParts,
  screenRadiusPt,
  serverTimingFromEntries,
  shareToken,
  signOverride,
  splitRequestUrl,
  studioHref,
  thumbnailUrl,
  toQueryString,
} from "@/lib/landing/hero";
import { parseIntent } from "@/lib/landing/parse-intent";
import { decodeShareToken } from "@/lib/share/token";
import { findIphoneModel } from "@/lib/devices/iphone";
import type { HeroIntent } from "@/types/landing/hero";

const TODAY = "2026-12-11";
const IPHONE_UA =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1";
const MAC_UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15";

function personal(input: string): HeroIntent {
  const intent = heroIntentFrom(parseIntent(input, TODAY, "en-GB"));

  if (!intent) {
    throw new Error(`expected an intent for ${input}`);
  }

  return intent;
}

describe("heroIntentFrom", () => {
  it("returns null for input it cannot read", () => {
    expect(heroIntentFrom(parseIntent("", TODAY))).toBeNull();
    expect(heroIntentFrom(parseIntent("not a date", TODAY))).toBeNull();
  });

  it("marks parsed input as personal", () => {
    expect(personal("1998-03-14")).toEqual({
      kind: "birthday",
      slug: "life-calendar",
      params: { birthDate: "1998-03-14", unit: "weeks" },
      personal: true,
    });
    expect(personal("@octocat").kind).toBe("github");
    expect(personal("2027-01-01").kind).toBe("countdown");
  });
});

describe("isSameIntent", () => {
  it("compares slug, params and whether the input was typed", () => {
    expect(isSameIntent(personal("@octocat"), personal("github.com/octocat"))).toBe(true);
    expect(isSameIntent(personal("@octocat"), personal("@torvalds"))).toBe(false);
    expect(isSameIntent(personal("1996-05-14"), HERO_SAMPLE_INTENT)).toBe(false);
    expect(isSameIntent(null, null)).toBe(true);
    expect(isSameIntent(null, HERO_SAMPLE_INTENT)).toBe(false);
  });
});

describe("toQueryString", () => {
  it("keeps slashes, colons, commas and @ readable", () => {
    expect(
      toQueryString([
        ["tz", "Asia/Kolkata"],
        ["title", "Jan 1, 2027"],
        ["username", "@me"],
      ]),
    ).toBe("tz=Asia/Kolkata&title=Jan%201,%202027&username=@me");
  });

  it("still escapes characters that would break the query", () => {
    expect(toQueryString([["title", "a&b=c#d"]])).toBe("title=a%26b%3Dc%23d");
  });
});

describe("heroRenderUrl", () => {
  it("builds the sample request in a stable order", () => {
    expect(
      heroRenderUrl({ intent: HERO_SAMPLE_INTENT, model: "iphone16pro", palette: null, timeZone: "Asia/Kolkata" }),
    ).toBe("/api/templates/life-calendar/v1?birthDate=1996-05-14&unit=weeks&model=iphone16pro&tz=Asia/Kolkata");
  });

  it("puts a picked palette before the model", () => {
    expect(
      heroRenderUrl({ intent: personal("@octocat"), model: "iphone16", palette: "ember", timeZone: "UTC" }),
    ).toBe("/api/templates/github/v1?username=octocat&palette=ember&model=iphone16&tz=UTC");
  });

  it("adds the thumbnail size to a request", () => {
    expect(thumbnailUrl("/api/templates/github/v1?username=octocat")).toBe(
      "/api/templates/github/v1?username=octocat&size=thumb",
    );
    expect(thumbnailUrl("/api/templates/moon/v1")).toBe("/api/templates/moon/v1?size=thumb");
  });
});

describe("studioHref", () => {
  it("leaves the sample birthday out of the studio link", () => {
    expect(studioHref(HERO_SAMPLE_INTENT, "iphone16pro", null)).toBe(
      "/templates/life-calendar?unit=weeks&model=iphone16pro",
    );
  });

  it("carries typed input, palette and model but no time zone", () => {
    expect(studioHref(personal("14 May 1996"), "iphone16pro", "ocean")).toBe(
      "/templates/life-calendar?birthDate=1996-05-14&unit=weeks&palette=ocean&model=iphone16pro",
    );
  });
});

describe("shareToken", () => {
  it("has no share token for the sample", () => {
    expect(shareToken(HERO_SAMPLE_INTENT, "iphone16pro", null)).toBeNull();
  });

  it("rounds the birthday to the Monday of its week", () => {
    const token = shareToken(personal("1996-05-14"), "iphone16pro", null);

    expect(token?.startsWith("1.")).toBe(true);
    expect(token).not.toContain("1996-05-14");
    expect(atob((token ?? "").slice(2).replaceAll("-", "+").replaceAll("_", "/"))).not.toContain("1996-05-14");
    expect(decodeShareToken(token ?? "")?.params.birthDate).toBe("1996-05-13");
  });

  it("shares a GitHub username", () => {
    const token = shareToken(personal("@octocat"), "iphone16pro", "rose");
    expect(decodeShareToken(token ?? "")).toEqual({
      slug: "github",
      params: { username: "octocat", palette: "rose", model: "iphone16pro" },
    });
  });
});

describe("signOverride", () => {
  it("keeps the daily sign for the sample", () => {
    expect(signOverride(HERO_SAMPLE_INTENT, TODAY)).toBeNull();
  });

  it("writes the week of life for a birthday", () => {
    expect(signOverride(personal("1996-05-14"), TODAY)).toEqual({ line1: "Week 1,591.", line2: "3,089 to go." });
  });

  it("counts the days to a future date", () => {
    expect(signOverride(personal("2027-01-01"), TODAY)).toEqual({ line1: "1 Jan 2027.", line2: "21 days left." });
    expect(signOverride(personal("2026-12-12"), TODAY)?.line2).toBe("1 day left.");
  });

  it("uses the handle for GitHub only when it fits", () => {
    expect(signOverride(personal("@octocat"), TODAY)).toEqual({ line1: "@octocat.", line2: "2026 in dots." });
    expect(signOverride(personal("@a-very-long-handle"), TODAY)?.line1).toBe("Your graph.");
  });
});

describe("facts", () => {
  it("formats dates as day, short month and year", () => {
    expect(formatFactDate("1996-05-14")).toBe("14 May 1996");
    expect(formatFactDate("nope")).toBe("nope");
  });

  it("describes the value behind an intent", () => {
    expect(intentFactValue(HERO_SAMPLE_INTENT)).toBe("14 May 1996");
    expect(intentFactValue(personal("@octocat"))).toBe("@octocat");
    expect(intentFactValue(personal("2027-01-01"))).toBe("1 Jan 2027");
  });

  it("joins device labels with non-breaking spaces", () => {
    expect(readableDeviceLabel("iPhone 16 Pro")).toBe("iPhone 16 Pro");
  });
});

describe("requestLineParts", () => {
  const before = "/api/templates/life-calendar/v1?birthDate=1996-05-14&unit=weeks&model=iphone16pro&tz=UTC";

  it("splits the path from the query", () => {
    expect(splitRequestUrl(before).path).toBe("/api/templates/life-calendar/v1");
    expect(splitRequestUrl("/api/templates/moon/v1")).toEqual({ path: "/api/templates/moon/v1", query: [] });
  });

  it("marks nothing as changed on the first render", () => {
    expect(requestLineParts(before, null).some((part) => part.changed)).toBe(false);
  });

  it("marks only the params that changed or appeared", () => {
    const after = "/api/templates/life-calendar/v1?birthDate=1998-03-14&unit=weeks&palette=ember&model=iphone16pro&tz=UTC";
    const parts = requestLineParts(after, before);

    expect(parts.filter((part) => part.changed).map((part) => part.key)).toEqual(["birthDate", "palette"]);
    expect(parts.map((part) => part.separator).join("")).toBe("?&&&&");
  });
});

describe("serverTimingFromEntries", () => {
  it("reads the render metric", () => {
    expect(serverTimingFromEntries([{ name: "db", duration: 3 }, { name: "render", duration: 84 }])).toBe(84);
    expect(serverTimingFromEntries([{ name: "db", duration: 3 }])).toBeNull();
    expect(serverTimingFromEntries(undefined)).toBeNull();
  });
});

describe("deviceFrameStyle", () => {
  it("draws the iPhone 16 Pro at one CSS pixel per point", () => {
    const device = findIphoneModel("iphone16pro");

    if (!device) {
      throw new Error("missing model");
    }

    const style = deviceFrameStyle(device);
    expect(style.maxWidth).toBe("426px");
    expect(style.screen.aspectRatio).toBe("1206 / 2622");
    expect(screenRadiusPt(device)).toBe(62);
    expect(parseFloat(style.frame.borderRadius)).toBeGreaterThan(parseFloat(style.screen.borderRadius));
  });

  it("falls back to a default radius for unknown screens", () => {
    expect(
      screenRadiusPt({ ptWidth: 1, ptHeight: 2, pxWidth: 3, pxHeight: 6, safeTop: 0, safeBottom: 0, cutout: "none" }),
    ).toBe(47);
  });
});

describe("paletteSignal", () => {
  it("uses the accent except for mono and paper", () => {
    const byId = (id: string) => PALETTES.find((palette) => palette.id === id);
    const ember = byId("ember");
    const mono = byId("mono");
    const paper = byId("paper");

    expect(ember && paletteSignal(ember)).toBe("#ff7a45");
    expect(mono && paletteSignal(mono)).toBeNull();
    expect(paper && paletteSignal(paper)).toBeNull();
  });
});

describe("guessIphoneModel", () => {
  it("prefers the default model when several share a screen", () => {
    expect(guessIphoneModel(IPHONE_UA, 402, 874, 3)?.id).toBe("iphone16pro");
  });

  it("picks the newest model for other screens", () => {
    expect(guessIphoneModel(IPHONE_UA, 852, 393, 3)?.id).toBe("iphone16");
  });

  it("returns null off iPhone or for unknown screens", () => {
    expect(guessIphoneModel(MAC_UA, 402, 874, 3)).toBeNull();
    expect(guessIphoneModel(IPHONE_UA, 500, 900, 3)).toBeNull();
  });
});
