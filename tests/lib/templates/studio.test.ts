import { describe, expect, it } from "vitest";

import { findTemplateDefinition, templateFields } from "@/lib/templates/registry";
import { parseOptionValues, serializeOptionValues } from "@/lib/templates/options";
import { handoffValues } from "@/lib/templates/studio";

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
