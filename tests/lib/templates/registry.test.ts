import { describe, expect, it } from "vitest";

import { COMMON_FIELD_KEYS } from "@/constants/templates/shared/common-fields";
import { findTemplateDefinition, templateFields } from "@/lib/templates/registry";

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
