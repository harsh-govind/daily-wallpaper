import type { TemplateField } from "@/types/templates/definition";

export type SharePayload = {
  slug: string;
  params: Record<string, string>;
};

export type ShareTemplateRule = {
  keys: readonly string[];
  weekRoundedKeys: readonly string[];
  fields: readonly TemplateField[];
};
