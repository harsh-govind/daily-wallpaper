import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { IphoneLinkView } from "@/components/shortcuts/iphone/iphone-link-view";
import { IPHONE_LINK_COPY } from "@/constants/shortcuts/setup";
import { shortcutSetupConfig } from "@/lib/shortcuts/config";
import { personalLink } from "@/lib/shortcuts/links";
import { deviceKeyExists } from "@/services/shortcuts/device";
import type { IphoneLinkPageProps } from "@/types/components/shortcuts";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: IPHONE_LINK_COPY.metaTitle,
  robots: { index: false, follow: false, nocache: true },
  referrer: "no-referrer",
};

export default async function IphoneLinkPage({ params }: IphoneLinkPageProps) {
  const { key } = await params;

  if (!(await deviceKeyExists(key))) {
    notFound();
  }

  const { origin, installUrl } = await shortcutSetupConfig();

  return <IphoneLinkView link={personalLink(origin, key)} installUrl={installUrl} />;
}
