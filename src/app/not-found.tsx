import type { Metadata } from "next";

import { StatusPage } from "@/components/layout/status-page";
import { PAGE_TITLES } from "@/constants/app/site";

export const metadata: Metadata = { title: PAGE_TITLES.notFound };

export default function NotFound() {
  return (
    <StatusPage
      code="404"
      title="Nothing grows here"
      description="This page doesn't exist, or the wallpaper was deleted."
    />
  );
}
