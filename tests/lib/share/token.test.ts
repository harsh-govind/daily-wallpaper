import { describe, expect, it } from "vitest";

import { SHARE_TOKEN_MAX_LENGTH, SHARE_TOKEN_PATTERN } from "@/constants/share/token";
import { decodeShareToken, encodeShareToken, isoWeekMonday } from "@/lib/share/token";

function decodedText(token: string) {
  const body = token.slice(token.indexOf(".") + 1).replaceAll("-", "+").replaceAll("_", "/");
  return Buffer.from(body, "base64").toString("utf8");
}

describe("isoWeekMonday", () => {
  it("rounds to the Monday of the ISO week", () => {
    expect(isoWeekMonday("1996-05-14")).toBe("1996-05-13");
    expect(isoWeekMonday("1996-05-13")).toBe("1996-05-13");
    expect(isoWeekMonday("1996-05-19")).toBe("1996-05-13");
  });

  it("crosses month and year boundaries", () => {
    expect(isoWeekMonday("2026-12-31")).toBe("2026-12-28");
    expect(isoWeekMonday("2027-01-03")).toBe("2026-12-28");
    expect(isoWeekMonday("2024-03-01")).toBe("2024-02-26");
    expect(isoWeekMonday("2000-02-29")).toBe("2000-02-28");
  });

  it("rejects invalid dates", () => {
    expect(isoWeekMonday("1996-02-30")).toBeNull();
    expect(isoWeekMonday("")).toBeNull();
  });
});

describe("share tokens", () => {
  it("round-trips a life calendar with the birthday rounded to its week", () => {
    const token = encodeShareToken({
      slug: "life-calendar",
      params: { birthDate: "1996-05-14", unit: "weeks", palette: "ember" },
    });

    expect(token).not.toBeNull();
    expect(decodeShareToken(token ?? "")).toEqual({
      slug: "life-calendar",
      params: { birthDate: "1996-05-13", unit: "weeks", palette: "ember" },
    });
  });

  it("never contains the raw birthday", () => {
    const token = encodeShareToken({ slug: "life-calendar", params: { birthDate: "1998-03-14" } }) ?? "";

    expect(token).not.toContain("1998-03-14");
    expect(decodedText(token)).not.toContain("1998-03-14");
    expect(decodedText(token)).toContain("1998-03-09");
  });

  it("is compact and URL safe", () => {
    const token = encodeShareToken({ slug: "github", params: { username: "octocat" } }) ?? "";

    expect(token.startsWith("1.")).toBe(true);
    expect(SHARE_TOKEN_PATTERN.test(token.slice(2))).toBe(true);
    expect(encodeURIComponent(token)).toBe(token);
    expect(token.length).toBeLessThan(64);
  });

  it("round-trips GitHub and countdown payloads", () => {
    const github = { slug: "github", params: { username: "octocat" } };
    const countdown = { slug: "countdown", params: { target: "2027-01-01", title: "Jan 1, 2027" } };

    expect(decodeShareToken(encodeShareToken(github) ?? "")).toEqual(github);
    expect(decodeShareToken(encodeShareToken(countdown) ?? "")).toEqual(countdown);
  });

  it("drops keys that are not shareable", () => {
    const token = encodeShareToken({
      slug: "life-calendar",
      params: { birthDate: "1996-05-14", eras: "true", secret: "x" },
    });

    expect(decodeShareToken(token ?? "")?.params).toEqual({ birthDate: "1996-05-13" });
  });

  it("refuses templates and payloads it cannot share", () => {
    expect(encodeShareToken({ slug: "birthdays", params: { people: "x" } })).toBeNull();
    expect(encodeShareToken({ slug: "life-calendar", params: {} })).toBeNull();
    expect(encodeShareToken({ slug: "life-calendar", params: { birthDate: "1996-13-14" } })).toBeNull();
  });

  it("re-rounds hand-made tokens so a raw birthday cannot be smuggled in", () => {
    const body = Buffer.from(JSON.stringify(["life-calendar", { birthDate: "1996-05-14" }]))
      .toString("base64url");

    expect(decodeShareToken(`1.${body}`)?.params.birthDate).toBe("1996-05-13");
  });

  it("rejects malformed tokens", () => {
    const valid = encodeShareToken({ slug: "github", params: { username: "octocat" } }) ?? "";

    expect(decodeShareToken("")).toBeNull();
    expect(decodeShareToken("garbage")).toBeNull();
    expect(decodeShareToken(`2${valid.slice(1)}`)).toBeNull();
    expect(decodeShareToken("1.!!!")).toBeNull();
    expect(decodeShareToken(`1.${Buffer.from("not json").toString("base64url")}`)).toBeNull();
    expect(decodeShareToken(`1.${Buffer.from(JSON.stringify({ slug: "github" })).toString("base64url")}`)).toBeNull();
    expect(decodeShareToken(`1.${"a".repeat(SHARE_TOKEN_MAX_LENGTH)}`)).toBeNull();
  });

  it("rejects values the template would not accept", () => {
    const forge = (params: Record<string, string>, slug = "github") =>
      decodeShareToken(`1.${Buffer.from(JSON.stringify([slug, params])).toString("base64url")}`);

    expect(forge({ username: "Claim your free iPhone at evil.example" })).toBeNull();
    expect(forge({ username: "octocat", palette: "not-a-palette" })).toBeNull();
    expect(forge({ username: "octocat", model: "nokia3310" })).toBeNull();
    expect(forge({ palette: "ember" })).toBeNull();
    expect(forge({ birthDate: "1996-05-14", lifespan: "1e15" }, "life-calendar")).toBeNull();
    expect(forge({ birthDate: "1996-05-14", lifespan: "500" }, "life-calendar")).toBeNull();
    expect(forge({ birthDate: "1996-05-14", unit: "eons" }, "life-calendar")).toBeNull();
    expect(forge({ target: "soon" }, "countdown")).toBeNull();
    expect(forge({ birthDate: "1996-05-14", lifespan: "80", unit: "weeks" }, "life-calendar")?.params).toEqual({
      birthDate: "1996-05-13",
      lifespan: "80",
      unit: "weeks",
    });
  });
});
