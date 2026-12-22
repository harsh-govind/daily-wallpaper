import { describe, expect, it } from "vitest";

import { COMMON_FIELD_KEYS } from "@/constants/templates/shared/common-fields";
import { POPULAR_TEMPLATE_COUNT, TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { findTemplateDefinition, splitByPopularity, templateFields } from "@/lib/templates/registry";

function panelDefault(slug: string) {
  const definition = findTemplateDefinition(slug);
  return definition ? templateFields(definition).find((field) => field.key === COMMON_FIELD_KEYS.panel)?.defaultValue : null;
}

describe("frosted panel default", () => {
  it("is on for dense grid templates", () => {
    expect(panelDefault("github")).toBe(true);
    expect(panelDefault("life-calendar")).toBe(true);
  });

  it("is off for text templates", () => {
    expect(panelDefault("quotes")).toBe(false);
    expect(panelDefault("on-this-day")).toBe(false);
  });
});

describe("splitByPopularity", () => {
  it("puts the top templates first and the rest under more", () => {
    const { popular, more } = splitByPopularity(TEMPLATE_DEFINITIONS, "iphone");

    expect(popular).toHaveLength(POPULAR_TEMPLATE_COUNT.iphone);
    expect(popular[0]?.slug).toBe("life-calendar");
    expect(more.map((template) => template.slug)).toContain("temperature");
    expect(popular.length + more.length).toBe(TEMPLATE_DEFINITIONS.length);
  });
});
