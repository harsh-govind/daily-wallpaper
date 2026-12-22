import { describe, expect, it } from "vitest";

import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { templateDevicePath } from "@/lib/app/routes";
import {
  filterTemplates,
  galleryHref,
  needsCaption,
  needsPhrase,
  parseDeviceKind,
  parseGalleryCategory,
  templateNeeds,
} from "@/lib/templates/gallery";
import { findTemplateDefinition } from "@/lib/templates/registry";

function template(slug: string) {
  const definition = findTemplateDefinition(slug);

  if (!definition) {
    throw new Error(`missing template ${slug}`);
  }

  return definition;
}

function slugs(query: string, category: Parameters<typeof filterTemplates>[1]["category"] = "all") {
  return filterTemplates(TEMPLATE_DEFINITIONS, { query, category }).map((entry) => entry.slug);
}

describe("template needs", () => {
  it("derives the needs from each definition", () => {
    expect(templateNeeds(template("life-calendar"))).toEqual(["birthday"]);
    expect(templateNeeds(template("github"))).toEqual(["GitHub username"]);
    expect(templateNeeds(template("year-progress"))).toEqual([]);
    expect(templateNeeds(template("streak"))).toEqual(["start date"]);
    expect(templateNeeds(template("countdown"))).toEqual(["target date"]);
  });

  it("keeps brand casing and lowercases plain labels", () => {
    expect(needsPhrase("GitHub username")).toBe("GitHub username");
    expect(needsPhrase("Birthday")).toBe("birthday");
    expect(needsPhrase("Started on")).toBe("start date");
  });

  it("captions a card", () => {
    expect(needsCaption(template("year-progress"))).toBe("Ready to use");
    expect(needsCaption(template("github"))).toBe("Add your GitHub username");
  });
});

describe("gallery filter", () => {
  it("returns everything without a filter", () => {
    expect(slugs("  ")).toHaveLength(TEMPLATE_DEFINITIONS.length);
  });

  it("matches every word, ignoring case", () => {
    expect(slugs("MOON phases")).toContain("moon");
    expect(slugs("countdown")).toContain("countdown");
    expect(slugs("moon zzz")).toEqual([]);
  });

  it("combines search with a category", () => {
    expect(slugs("", "sky").every((slug) => template(slug).category === "sky")).toBe(true);
    expect(slugs("moon", "words")).toEqual([]);
  });

  it("falls back to all for unknown categories", () => {
    expect(parseGalleryCategory("sky")).toBe("sky");
    expect(parseGalleryCategory("nope")).toBe("all");
    expect(parseGalleryCategory(undefined)).toBe("all");
  });

  it("keeps the filter in the address", () => {
    expect(galleryHref("/templates", { query: "", category: "all" })).toBe("/templates");
    expect(galleryHref("/templates", { query: " moon ", category: "sky" })).toBe("/templates?q=moon&category=sky");
  });
});

describe("gallery device", () => {
  it("only puts the device in the address when it isn't the visitor's default", () => {
    const everything = { query: "", category: "all" } as const;

    expect(galleryHref("/templates", everything, { kind: "desktop", defaultKind: "desktop" })).toBe("/templates");
    expect(galleryHref("/templates", everything, { kind: "desktop", defaultKind: "iphone" })).toBe("/templates?screen=desktop");
    expect(galleryHref("/templates", everything, { kind: "iphone", defaultKind: "desktop" })).toBe("/templates?screen=iphone");
  });

  it("opens the editor on the device being browsed", () => {
    expect(templateDevicePath("moon", { kind: "iphone", defaultKind: "iphone" })).toBe("/templates/moon");
    expect(templateDevicePath("moon", { kind: "desktop", defaultKind: "desktop" })).toBe("/templates/moon?screen=desktop");
    expect(templateDevicePath("moon", { kind: "iphone", defaultKind: "desktop" })).toBe("/templates/moon?screen=iphone");
  });

  it("falls back to the visitor's device", () => {
    expect(parseDeviceKind("desktop", "iphone")).toBe("desktop");
    expect(parseDeviceKind("tv", "iphone")).toBe("iphone");
  });
});
