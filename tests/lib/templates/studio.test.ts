import { describe, expect, it } from "vitest";

import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { findTemplateDefinition, templateFields } from "@/lib/templates/registry";
import { parseOptionValues, serializeOptionValues } from "@/lib/templates/options";
import { groupFields, handoffValues, splitStudioGroups } from "@/lib/templates/studio";

function fieldsOf(slug: string) {
  const definition = findTemplateDefinition(slug);
  return definition ? templateFields(definition) : [];
}

describe("handoffValues", () => {
  it("keeps only the template's own field keys", () => {
    const fields = fieldsOf("life-calendar");
    const values = handoffValues(fields, "?birthDate=1998-05-14&unit=weeks&model=iphone16&palette=ember&utm_source=x&tz=UTC");

    expect(values).toEqual({ birthDate: "1998-05-14", unit: "weeks", model: "iphone16", palette: "ember" });
  });

  it("reads a GitHub username and a countdown target", () => {
    expect(handoffValues(fieldsOf("github"), "?username=octocat&birthDate=1998-05-14")).toEqual({ username: "octocat" });
    expect(handoffValues(fieldsOf("countdown"), "?target=2027-01-01")).toEqual({ target: "2027-01-01" });
  });

  it("is empty without a query", () => {
    expect(handoffValues(fieldsOf("life-calendar"), "")).toEqual({});
  });

  it("leaves validation to parseOptionValues", () => {
    const fields = fieldsOf("life-calendar");
    const values = parseOptionValues(
      fields,
      new URLSearchParams(serializeOptionValues(handoffValues(fields, "?birthDate=1998-13-40&palette=nope&model=iphone16"))),
      "2026-12-11",
    );

    expect(values.birthDate).not.toBe("1998-13-40");
    expect(values.palette).not.toBe("nope");
    expect(values.model).toBe("iphone16");
  });
});

describe("splitStudioGroups", () => {
  it("puts every field in exactly one tab, except the screen switch", () => {
    for (const slug of ["countdown", "github", "quotes", "team-hours"]) {
      const fields = fieldsOf(slug);
      const tabs = splitStudioGroups(groupFields(fields));
      const keys = Object.values(tabs).flatMap((groups) => groups.flatMap((group) => group.fields.map((field) => field.key)));

      expect(keys.toSorted()).toEqual(fields.map((field) => field.key).filter((key) => key !== "screen").toSorted());
    }
  });

  it("keeps what the wallpaper says apart from how it looks", () => {
    const tabs = splitStudioGroups(groupFields(fieldsOf("countdown")));
    const titles = (groups: { title: string }[]) => groups.map((group) => group.title);

    expect(titles(tabs.colors)).toEqual(["Colors"]);
    expect(titles(tabs.background)).toEqual(["Background"]);
    expect(titles(tabs.dots)).toEqual(["Dots"]);
    expect(titles(tabs.device)).toEqual(["Device"]);
  });
});

describe("template option keys", () => {
  it("never reuses a key within one template", () => {
    for (const definition of TEMPLATE_DEFINITIONS) {
      const keys = templateFields(definition).map((field) => field.key);

      expect(new Set(keys).size, definition.slug).toBe(keys.length);
    }
  });
});

describe("renamed option keys", () => {
  it("keeps a count style saved under its old name", () => {
    for (const slug of ["countdown", "streak"]) {
      const values = parseOptionValues(fieldsOf(slug), new URLSearchParams("display=number"), "2026-12-22");

      expect(values.countStyle, slug).toBe("number");
      expect(values.display, slug).not.toBe("number");
    }
  });

  it("prefers the new name and ignores a monitor under the old one", () => {
    const fields = fieldsOf("countdown");

    expect(parseOptionValues(fields, new URLSearchParams("display=number&countStyle=bar"), "2026-12-22").countStyle).toBe("bar");
    expect(parseOptionValues(fields, new URLSearchParams("display=uhd4k"), "2026-12-22")).toMatchObject({
      countStyle: "dots",
      display: "uhd4k",
    });
  });
});
