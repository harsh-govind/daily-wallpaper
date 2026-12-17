import { describe, expect, it } from "vitest";

import { APP_NAME } from "@/constants/app/site";
import { GUIDE_ARTICLES } from "@/constants/seo/guides";
import { TEMPLATE_SEO } from "@/constants/seo/templates";
import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { faqJsonLd, serializeJsonLd } from "@/lib/seo/structured-data";
import { relatedTemplates, templateFaq, templateSeo } from "@/lib/seo/templates";

const BRAND_SUFFIX = ` · ${APP_NAME}`.length;
const MAX_DESCRIPTION = 160;
const MAX_TITLE = 75;

describe("template SEO copy", () => {
  it("covers every template, and nothing else", () => {
    const slugs = TEMPLATE_DEFINITIONS.map((template) => template.slug).sort();
    expect(Object.keys(TEMPLATE_SEO).sort()).toEqual(slugs);
  });

  it.each(TEMPLATE_DEFINITIONS.map((template) => [template.slug, template] as const))(
    "%s has search-length titles and descriptions",
    (_, template) => {
      const seo = templateSeo(template);
      expect(seo.title.length + BRAND_SUFFIX).toBeLessThanOrEqual(MAX_TITLE);
      expect(seo.description.length).toBeLessThanOrEqual(MAX_DESCRIPTION);
      expect(seo.intro.length).toBeGreaterThan(0);
      expect(seo.faq.length).toBeGreaterThan(0);
    },
  );

  it("gives every template a unique title and description", () => {
    const seo = TEMPLATE_DEFINITIONS.map(templateSeo);
    expect(new Set(seo.map((entry) => entry.title)).size).toBe(seo.length);
    expect(new Set(seo.map((entry) => entry.description)).size).toBe(seo.length);
  });

  it("adds the shared questions after the template's own", () => {
    const seo = templateSeo(TEMPLATE_DEFINITIONS[0]);
    const faq = templateFaq(seo);
    expect(faq.slice(0, seo.faq.length)).toEqual(seo.faq);
    expect(faq.length).toBeGreaterThan(seo.faq.length);
  });
});

describe("relatedTemplates", () => {
  it("leaves out the template itself and puts its own category first", () => {
    const life = TEMPLATE_DEFINITIONS.find((template) => template.slug === "life-calendar")!;
    const related = relatedTemplates(life, 4);
    expect(related).toHaveLength(4);
    expect(related.map((template) => template.slug)).not.toContain("life-calendar");
    expect(related[0].category).toBe(life.category);
  });
});

describe("guide articles", () => {
  it("have unique slugs and only link to real templates", () => {
    const templateSlugs = new Set(TEMPLATE_DEFINITIONS.map((template) => template.slug));
    expect(new Set(GUIDE_ARTICLES.map((guide) => guide.slug)).size).toBe(GUIDE_ARTICLES.length);

    for (const guide of GUIDE_ARTICLES) {
      expect(guide.description.length).toBeLessThanOrEqual(MAX_DESCRIPTION);
      for (const slug of guide.templates ?? []) {
        expect(templateSlugs.has(slug)).toBe(true);
      }
    }
  });
});

describe("structured data", () => {
  it("builds an FAQPage from questions", () => {
    const data = faqJsonLd([{ question: "Free?", answer: "Yes." }]);
    expect(data["@type"]).toBe("FAQPage");
    expect(data.mainEntity[0]).toMatchObject({ name: "Free?", acceptedAnswer: { text: "Yes." } });
  });

  it("can't break out of its script tag", () => {
    const html = serializeJsonLd({ name: "</script><script>alert(1)</script>" });
    expect(html).not.toContain("</script>");
    expect(JSON.parse(html).name).toBe("</script><script>alert(1)</script>");
  });
});
