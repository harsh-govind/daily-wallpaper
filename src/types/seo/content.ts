import type { ContentDocument } from "@/types/content/document";

export type FaqItem = {
  question: string;
  answer: string;
};

export type TemplateSeo = {
  /** The search phrase the page is built around, written as a heading. */
  heading: string;
  /** Document title, without the brand suffix. Keep it under about 60 characters with the suffix. */
  title: string;
  /** Meta description, under about 155 characters. */
  description: string;
  intro: string[];
  uses: string[];
  faq: FaqItem[];
};

export type GuideArticle = ContentDocument & {
  slug: string;
  /** Short label for links and the guide index. */
  label: string;
  faq?: FaqItem[];
  /** Template slugs to suggest at the end of the article. */
  templates?: string[];
};

export type JsonLdValue = Record<string, unknown> | Record<string, unknown>[];
