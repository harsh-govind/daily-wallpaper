import type { Metadata } from "next";

import { TemplateGallery } from "@/components/templates/gallery/template-gallery";
import { PAGE_TITLES } from "@/constants/app/site";

export const metadata: Metadata = { title: PAGE_TITLES.templates };

export default function TemplatesPage() {
  return <TemplateGallery />;
}
