import type { Metadata } from "next";

import { ContentPage } from "@/components/content/content-page";
import { PRIVACY_POLICY } from "@/constants/content/legal";

export const metadata: Metadata = { title: PRIVACY_POLICY.title, description: PRIVACY_POLICY.description };

export default function PrivacyPage() {
  return <ContentPage document={PRIVACY_POLICY} />;
}
