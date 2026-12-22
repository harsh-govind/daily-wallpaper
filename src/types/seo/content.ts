import type { ContentDocument } from "@/types/content/document";

export type FaqItem = {
  question: string;
  answer: string;
};

export type TemplateSeo = {
  heading: string;
  title: string;
  description: string;
  intro: string[];
  uses: string[];
  faq: FaqItem[];
};

export type GuideArticle = ContentDocument & {
  slug: string;
  label: string;
  faq?: FaqItem[];
  templates?: string[];
};

export type JsonLdValue = Record<string, unknown> | Record<string, unknown>[];
