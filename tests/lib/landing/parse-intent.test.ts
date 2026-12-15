import { describe, expect, it } from "vitest";

import { INTENT_ECHOES, INTENT_LABELS } from "@/constants/landing/intent";
import { COUNTDOWN_FIELD_KEYS } from "@/constants/templates/countdown/definition";
import { GITHUB_FIELD_KEYS } from "@/constants/templates/github/definition";
import { LIFE_FIELD_KEYS } from "@/constants/templates/life-calendar/definition";
import { datePartOrder, parseDateInput, parseGithubUsername, parseIntent } from "@/lib/landing/parse-intent";

const TODAY = "2026-12-10";

describe("parseIntent", () => {
  it("reads a past ISO date as a birthday", () => {
    expect(parseIntent("1998-03-14", TODAY)).toEqual({
      kind: "birthday",
      slug: "life-calendar",
      params: { [LIFE_FIELD_KEYS.birthDate]: "1998-03-14", [LIFE_FIELD_KEYS.unit]: "weeks" },
      label: INTENT_LABELS.birthday,
      echo: INTENT_ECHOES.birthday,
    });
  });

  it("reads a future date as a countdown", () => {
    const intent = parseIntent("2027-01-01", TODAY);

    expect(intent.kind).toBe("countdown");
    expect(intent.slug).toBe("countdown");
    expect(intent.params[COUNTDOWN_FIELD_KEYS.target]).toBe("2027-01-01");
    expect(intent.params[COUNTDOWN_FIELD_KEYS.title]).toBe("Jan 1, 2027");
    expect(intent.label).toBe("Counting down to");
  });

  it("treats today as a birthday and tomorrow as a countdown", () => {
    expect(parseIntent(TODAY, TODAY).kind).toBe("birthday");
    expect(parseIntent("2026-12-11", TODAY).kind).toBe("countdown");
    expect(parseIntent("2026-12-31", TODAY).kind).toBe("countdown");
    expect(parseIntent("2026-12-31", "2026-12-31").kind).toBe("birthday");
  });

  it("reads GitHub handles and profile URLs", () => {
    for (const input of ["@octocat", "github.com/octocat", "https://github.com/octocat/", " https://www.github.com/octocat?tab=repositories "]) {
      const intent = parseIntent(input, TODAY);
      expect(intent.kind).toBe("github");
      expect(intent.slug).toBe("github");
      expect(intent.params).toEqual({ [GITHUB_FIELD_KEYS.username]: "octocat" });
      expect(intent.label).toBe("My GitHub is");
    }
  });

  it("rejects invalid GitHub usernames", () => {
    expect(parseIntent("@-octocat", TODAY).kind).toBe("none");
    expect(parseIntent("@octo--", TODAY).kind).toBe("none");
    expect(parseIntent(`@${"a".repeat(40)}`, TODAY).kind).toBe("none");
    expect(parseGithubUsername("octocat")).toBeNull();
  });

  it("returns none for empty, partial and invalid input", () => {
    expect(parseIntent("", TODAY)).toEqual({ kind: "none", slug: null, params: {}, label: INTENT_LABELS.none, echo: "" });
    expect(parseIntent("1998-03", TODAY).kind).toBe("none");
    expect(parseIntent("1998-02-30", TODAY).kind).toBe("none");
    expect(parseIntent("hello", TODAY)).toMatchObject({ kind: "none", echo: INTENT_ECHOES.none });
  });

  it("rejects dates too far in the past or future", () => {
    expect(parseIntent("1880-01-01", TODAY).kind).toBe("none");
    expect(parseIntent("2099-01-01", TODAY).kind).toBe("none");
  });

  it("accepts leap days only in leap years", () => {
    expect(parseIntent("2000-02-29", TODAY).kind).toBe("birthday");
    expect(parseIntent("2001-02-29", TODAY).kind).toBe("none");
    expect(parseIntent("2028-02-29", TODAY).kind).toBe("countdown");
  });
});

describe("parseDateInput", () => {
  it("reads common written dates", () => {
    expect(parseDateInput("14 May 1996", TODAY)).toBe("1996-05-14");
    expect(parseDateInput("May 14, 1996", TODAY)).toBe("1996-05-14");
    expect(parseDateInput("14th Sept 1996", TODAY)).toBe("1996-09-14");
    expect(parseDateInput("1996 May 14", TODAY)).toBe("1996-05-14");
    expect(parseDateInput("1996/5/14", TODAY)).toBe("1996-05-14");
    expect(parseDateInput("31 Dec 2026", TODAY)).toBe("2026-12-31");
  });

  it("uses the locale's day and month order for numeric dates", () => {
    expect(parseDateInput("03/04/1998", TODAY, "en-US")).toBe("1998-03-04");
    expect(parseDateInput("03/04/1998", TODAY, "en-GB")).toBe("1998-04-03");
    expect(parseDateInput("03.04.1998", TODAY, "de-DE")).toBe("1998-04-03");
  });

  it("swaps day and month when only one order is valid", () => {
    expect(parseDateInput("14/05/1996", TODAY, "en-US")).toBe("1996-05-14");
    expect(parseDateInput("05/14/1996", TODAY, "en-GB")).toBe("1996-05-14");
  });

  it("resolves two-digit years around today", () => {
    expect(parseDateInput("14/05/96", TODAY, "en-GB")).toBe("1996-05-14");
    expect(parseDateInput("01/01/27", TODAY, "en-GB")).toBe("2027-01-01");
  });

  it("rejects impossible dates", () => {
    expect(parseDateInput("31/02/1996", TODAY, "en-GB")).toBeNull();
    expect(parseDateInput("13/13/1996", TODAY, "en-GB")).toBeNull();
    expect(parseDateInput("May 1996", TODAY)).toBeNull();
    expect(parseDateInput("ma 14 1996", TODAY)).toBeNull();
  });
});

describe("datePartOrder", () => {
  it("detects locale order", () => {
    expect(datePartOrder("en-US")).toBe("mdy");
    expect(datePartOrder("en-GB")).toBe("dmy");
    expect(datePartOrder("ja-JP")).toBe("ymd");
    expect(datePartOrder("not a locale!!")).toBe("dmy");
  });
});
