import type { Metadata } from "next";

import { ContentPage } from "@/components/content/content-page";
import { JsonLd } from "@/components/seo/json-ld";
import { SeoLinks, SeoRow } from "@/components/seo/seo-blocks";
import { ROUTES } from "@/constants/app/routes";
import { SHORTCUT_GUIDE } from "@/constants/content/guide";
import { GUIDE_ARTICLES, GUIDE_INDEX_COPY } from "@/constants/seo/guides";
import { guidePath } from "@/lib/app/routes";
import { itemListJsonLd } from "@/lib/seo/structured-data";

export const metadata: Metadata = {
  title: SHORTCUT_GUIDE.title,
  description: SHORTCUT_GUIDE.description,
  alternates: { canonical: ROUTES.guide },
};

export default function GuidePage() {
  const guides = GUIDE_ARTICLES.map((guide) => ({ href: guidePath(guide.slug), title: guide.title, detail: guide.description }));

  return (
    <>
      <JsonLd data={itemListJsonLd(guides.map((guide) => ({ name: guide.title, path: guide.href })))} />
      <ContentPage document={SHORTCUT_GUIDE}>
        <SeoRow index={SHORTCUT_GUIDE.sections.length + 1} title={GUIDE_INDEX_COPY.title}>
          <SeoLinks items={guides} />
        </SeoRow>
      </ContentPage>
    </>
  );
}
