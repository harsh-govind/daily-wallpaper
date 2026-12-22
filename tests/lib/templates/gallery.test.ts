import { describe, expect, it } from "vitest";

import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import {
  filterTemplates,
  galleryHref,
  needsCaption,
  needsPhrase,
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
