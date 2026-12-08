import type { Metadata } from "next";

import { ContentPage } from "@/components/content/content-page";
import { TERMS_OF_SERVICE } from "@/constants/content/legal";

export const metadata: Metadata = { title: TERMS_OF_SERVICE.title, description: TERMS_OF_SERVICE.description };

export default function TermsPage() {
  return <ContentPage document={TERMS_OF_SERVICE} />;
}
