import { FIELD_GROUPS } from "@/constants/templates/shared/common-fields";
import { TEXT_STYLE_FIELDS } from "@/constants/templates/shared/text";
import type { TemplateDefinition } from "@/types/templates/definition";

export const QUOTES_FIELD_KEYS = {
  collection: "collection",
  rotation: "rotation",
  customText: "customText",
  customAuthor: "customAuthor",
  showAuthor: "showAuthor",
} as const;

export const QUOTES_TEMPLATE: TemplateDefinition = {
  slug: "quotes",
  name: "Quotes",
  tagline: "A line worth reading every unlock",
  description:
    "Hand-picked lines from the Stoics, builders and writers, rotating daily or weekly, or your own words. Set in serif or sans, sized to fit perfectly.",
  category: "words",
  usesCells: false,
  fields: [
    {
      key: QUOTES_FIELD_KEYS.collection,
      label: "Collection",
      group: FIELD_GROUPS.content,
      type: "select",
      options: [
        { value: "stoic", label: "Stoic" },
        { value: "memento", label: "Memento mori" },
        { value: "builders", label: "Builders" },
        { value: "focus", label: "Focus" },
        { value: "custom", label: "My own words" },
      ],
      defaultValue: "stoic",
    },
    {
      key: QUOTES_FIELD_KEYS.rotation,
      label: "Change quote",
      group: FIELD_GROUPS.content,
      type: "select",
      display: "segmented",
      options: [
        { value: "daily", label: "Daily" },
        { value: "weekly", label: "Weekly" },
      ],
      defaultValue: "daily",
      showWhen: { key: QUOTES_FIELD_KEYS.collection, equals: ["stoic", "memento", "builders", "focus"] },
    },
    {
      key: QUOTES_FIELD_KEYS.customText,
      label: "Your quote",
      group: FIELD_GROUPS.content,
      type: "textarea",
      placeholder: "Write something you want to see every day.",
      maxLength: 280,
      defaultValue: "",
      showWhen: { key: QUOTES_FIELD_KEYS.collection, equals: "custom" },
    },
    {
      key: QUOTES_FIELD_KEYS.customAuthor,
      label: "Attribution",
      group: FIELD_GROUPS.content,
      type: "text",
      maxLength: 60,
      defaultValue: "",
      showWhen: { key: QUOTES_FIELD_KEYS.collection, equals: "custom" },
    },
    ...TEXT_STYLE_FIELDS,
    {
      key: QUOTES_FIELD_KEYS.showAuthor,
      label: "Show author",
      group: FIELD_GROUPS.text,
      type: "toggle",
      defaultValue: true,
    },
  ],
  sampleValues: { palette: "paper" },
};
