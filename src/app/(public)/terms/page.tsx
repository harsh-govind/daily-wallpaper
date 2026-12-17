import type { Metadata } from "next";

import { ContentPage } from "@/components/content/content-page";
import { ROUTES } from "@/constants/app/routes";
import { TERMS_OF_SERVICE } from "@/constants/content/legal";

export const metadata: Metadata = { title: TERMS_OF_SERVICE.title, description: TERMS_OF_SERVICE.description, alternates: { canonical: ROUTES.terms } };

export default function TermsPage() {
  return <ContentPage document={TERMS_OF_SERVICE} />;
}
