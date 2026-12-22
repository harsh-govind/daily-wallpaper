import { describe, expect, it } from "vitest";

import { DESKTOP_LOOKS } from "@/constants/templates/desktop-looks";
import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { withScreen } from "@/lib/templates/desktop-look";
import { defaultOptionValues, parseOptionValues, serializeOptionValues } from "@/lib/templates/options";
import { templateFields } from "@/lib/templates/registry";

const TODAY = "2026-12-22";

describe("desktop looks", () => {
  it("gives every template a valid background", () => {
    for (const definition of TEMPLATE_DEFINITIONS) {
      const look = DESKTOP_LOOKS[definition.slug];
      expect(look, definition.slug).toBeDefined();

      const params = new URLSearchParams(serializeOptionValues(look));
      expect(parseOptionValues(templateFields(definition), params, TODAY), definition.slug).toMatchObject(look);
    }

    expect(Object.keys(DESKTOP_LOOKS)).toHaveLength(TEMPLATE_DEFINITIONS.length);
  });

  it("dresses a plain wallpaper for a computer and undoes it for an iPhone", () => {
    const fields = templateFields(TEMPLATE_DEFINITIONS[0]);
    const slug = TEMPLATE_DEFINITIONS[0].slug;
    const defaults = defaultOptionValues(fields, TODAY);
    const desktop = withScreen(slug, defaults, defaults, "desktop");

    expect(desktop).toMatchObject({ screen: "desktop", ...DESKTOP_LOOKS[slug] });
    expect(withScreen(slug, desktop, defaults, "iphone")).toEqual(defaults);
  });

  it("leaves room around the content for someone's own photo", () => {
    const values = { screen: "iphone", backdrop: "photo", desktopSize: 88 };

    expect(withScreen("github", values, {}, "desktop")).toMatchObject({ backdrop: "photo", desktopSize: 55 });
    expect(withScreen("github", { ...values, desktopSize: 70 }, {}, "desktop")).toMatchObject({ desktopSize: 70 });
    expect(withScreen("github", values, {}, "iphone")).toMatchObject({ desktopSize: 88 });
  });

  it("keeps a background someone chose", () => {
    const values = { screen: "iphone", backdrop: "horizon", backdropIntensity: 70 };

    expect(withScreen("github", values, {}, "desktop")).toEqual({ ...values, screen: "desktop" });
    expect(withScreen("github", { ...values, screen: "desktop" }, {}, "iphone")).toEqual(values);
  });
});
