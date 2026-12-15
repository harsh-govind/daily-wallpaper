import { describe, expect, it } from "vitest";

import { OG_IMAGE_SIZE } from "@/constants/app/site";
import { SHARE_CARD } from "@/constants/share/card";
import { DOTO_ADVANCE_EM } from "@/constants/landing/sign";
import { shareImagePath, sharePath } from "@/lib/app/routes";
import {
  shareCardLayout,
  shareDevice,
  shareRenderPath,
  shareStat,
  shareStatEm,
  shareUrl,
  xIntentUrl,
} from "@/lib/share/card";
import { decodeShareToken, encodeShareToken } from "@/lib/share/token";

const TODAY = "2026-12-11";

describe("shareStat", () => {
  it("counts weeks of life from the rounded birthday", () => {
    const stat = shareStat({ slug: "life-calendar", params: { birthDate: "1996-05-13", unit: "weeks" } }, TODAY);

    expect(stat).toMatchObject({ kind: "birthday", headline: "Week 1,591", detail: "of 4,680" });
    expect(stat?.postText).toContain("week 1,591 of 4,680");
  });

  it("honours a lifespan in the token", () => {
    const stat = shareStat({ slug: "life-calendar", params: { birthDate: "1996-05-13", lifespan: "80" } }, TODAY);
    expect(stat?.detail).toBe("of 4,160");
  });

  it("names the GitHub handle and the year", () => {
    expect(shareStat({ slug: "github", params: { username: "octocat" } }, TODAY)).toMatchObject({
      kind: "github",
      headline: "@octocat",
      detail: "2026 in dots",
    });
  });

  it("counts down to a date and says Today on the day", () => {
    expect(shareStat({ slug: "countdown", params: { target: "2027-01-01" } }, TODAY)).toMatchObject({
      headline: "21 days",
      detail: "to 1 Jan 2027",
    });
    expect(shareStat({ slug: "countdown", params: { target: "2026-12-12" } }, TODAY)?.headline).toBe("1 day");
    expect(shareStat({ slug: "countdown", params: { target: TODAY } }, TODAY)?.headline).toBe("Today");
  });

  it("returns null for unknown slugs and missing values", () => {
    expect(shareStat({ slug: "moon", params: {} }, TODAY)).toBeNull();
    expect(shareStat({ slug: "life-calendar", params: {} }, TODAY)).toBeNull();
    expect(shareStat({ slug: "github", params: {} }, TODAY)).toBeNull();
    expect(shareStat({ slug: "countdown", params: { target: "soon" } }, TODAY)).toBeNull();
  });
});

describe("share URLs", () => {
  const token = encodeShareToken({ slug: "life-calendar", params: { birthDate: "1996-05-14", unit: "weeks" } }) ?? "";

  it("never carries the raw birthday", () => {
    const url = shareUrl("https://dailywallpaper.xyz", token, TODAY);
    const payload = decodeShareToken(token);

    expect(url).toBe(`https://dailywallpaper.xyz${sharePath(token)}?d=${TODAY}`);
    expect(url).not.toContain("1996-05-14");
    expect(payload?.params.birthDate).toBe("1996-05-13");
    expect(shareRenderPath(payload ?? { slug: "", params: {} }, "UTC")).not.toContain("1996-05-14");
  });

  it("points the card at a stable path", () => {
    expect(shareImagePath(token)).toBe(`/share/${token}/card`);
  });

  it("builds an X intent with the text and link encoded", () => {
    const intent = new URL(xIntentUrl("Week 1,591 of 4,680.", "https://dailywallpaper.xyz/share/1.x?d=2026-12-11"));

    expect(intent.origin + intent.pathname).toBe("https://x.com/intent/post");
    expect(intent.searchParams.get("text")).toBe("Week 1,591 of 4,680.");
    expect(intent.searchParams.get("url")).toBe("https://dailywallpaper.xyz/share/1.x?d=2026-12-11");
  });
});

describe("share card layout", () => {
  it("keeps the stat inside the text column", () => {
    for (const username of ["octocat", "a-very-long-github-handle-name-here-39"]) {
      const stat = shareStat({ slug: "github", params: { username } }, TODAY);
      const device = shareDevice({ slug: "github", params: {} });
      const layout = stat ? shareCardLayout(stat, OG_IMAGE_SIZE.width, OG_IMAGE_SIZE.height, device) : null;
      const textWidth = OG_IMAGE_SIZE.width - SHARE_CARD.paddingX * 2 - SHARE_CARD.gap - (layout?.phoneWidth ?? 0);

      expect(layout).not.toBeNull();
      expect((layout?.statSize ?? 0) * (stat?.headline.length ?? 0) * DOTO_ADVANCE_EM).toBeLessThanOrEqual(textWidth);
      expect((layout?.detailSize ?? 0) * (stat?.detail.length ?? 0) * DOTO_ADVANCE_EM).toBeLessThanOrEqual(textWidth);
      expect(layout?.statSize).toBeLessThanOrEqual(SHARE_CARD.statMaxPx);
    }
  });

  it("sizes the page stat by its widest line", () => {
    const graph = shareStat({ slug: "github", params: { username: "octocat" } }, TODAY);
    const countdown = shareStat({ slug: "countdown", params: { target: "2027-01-01" } }, TODAY);

    expect(graph ? shareStatEm(graph) : 0).toBeCloseTo(SHARE_CARD.minColumns * DOTO_ADVANCE_EM);
    expect(countdown ? shareStatEm(countdown) : 0).toBeCloseTo(13 * SHARE_CARD.detailRatio * DOTO_ADVANCE_EM);
  });

  it("falls back to the default phone", () => {
    expect(shareDevice({ slug: "github", params: { model: "nope" } }).id).toBe("iphone16pro");
    expect(shareDevice({ slug: "github", params: { model: "iphone16" } }).id).toBe("iphone16");
  });
});
