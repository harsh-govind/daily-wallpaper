import type { Metadata } from "next";

import { ContentPage } from "@/components/content/content-page";
import { ROUTES } from "@/constants/app/routes";
import { PRIVACY_POLICY } from "@/constants/content/legal";

export const metadata: Metadata = { title: PRIVACY_POLICY.title, description: PRIVACY_POLICY.description, alternates: { canonical: ROUTES.privacy } };

export default function PrivacyPage() {
  return <ContentPage document={PRIVACY_POLICY} />;
}
