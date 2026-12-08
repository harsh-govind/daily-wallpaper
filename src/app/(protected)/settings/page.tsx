import type { Metadata } from "next";

import { Settings } from "@/components/settings/settings";
import { PAGE_TITLES } from "@/constants/app/site";

export const metadata: Metadata = { title: PAGE_TITLES.settings };

export default function SettingsPage() {
  return <Settings />;
}
