import type { TemplateCategory } from "@/types/templates/definition";

export type GalleryCategory = TemplateCategory | "all";

export type GalleryFilter = {
  query: string;
  category: GalleryCategory;
};
