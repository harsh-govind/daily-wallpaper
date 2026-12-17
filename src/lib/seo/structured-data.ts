import { AUTHOR, GITHUB_REPO } from "@/constants/app/project";
import { APP_DESCRIPTION, APP_NAME } from "@/constants/app/site";
import { siteUrl } from "@/lib/app/site-url";
import type { FaqItem, JsonLdValue } from "@/types/seo/content";

const SCHEMA_CONTEXT = "https://schema.org";

/** Escapes "<" so a value can never close the surrounding script tag early. */
export function serializeJsonLd(data: JsonLdValue) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl()).toString();
}

export function websiteJsonLd() {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "WebSite",
    name: APP_NAME,
    url: absoluteUrl("/"),
    description: APP_DESCRIPTION,
  };
}

export function applicationJsonLd({
  name = APP_NAME,
  description = APP_DESCRIPTION,
  path = "/",
  image,
}: { name?: string; description?: string; path?: string; image?: string } = {}) {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "WebApplication",
    name,
    description,
    url: absoluteUrl(path),
    ...(image ? { image: absoluteUrl(image) } : {}),
    applicationCategory: "LifestyleApplication",
    operatingSystem: "iOS",
    browserRequirements: "Requires the Shortcuts app for daily updates",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: { "@type": "Person", name: AUTHOR.name, url: AUTHOR.url },
    sameAs: [GITHUB_REPO.url],
  };
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function articleJsonLd({ title, description, path }: { title: string; description: string; path: string }) {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "Article",
    headline: title,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    author: { "@type": "Person", name: AUTHOR.name, url: AUTHOR.url },
    publisher: { "@type": "Organization", name: APP_NAME, url: absoluteUrl("/") },
  };
}

export function itemListJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}
