import type { TemplateCategory } from "@/types/templates/definition";

export const TEMPLATE_CATEGORIES: { id: TemplateCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "time", label: "Time" },
  { id: "life", label: "Life" },
  { id: "data", label: "Data" },
  { id: "sky", label: "Sky" },
  { id: "words", label: "Words" },
  { id: "art", label: "Art" },
];
