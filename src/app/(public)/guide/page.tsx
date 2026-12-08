import type { Metadata } from "next";

import { ContentPage } from "@/components/content/content-page";
import { SHORTCUT_GUIDE } from "@/constants/content/guide";

export const metadata: Metadata = { title: SHORTCUT_GUIDE.title, description: SHORTCUT_GUIDE.description };

export default function GuidePage() {
  return <ContentPage document={SHORTCUT_GUIDE} />;
}
