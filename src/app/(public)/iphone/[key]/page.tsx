import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

import { IphoneLinkView } from "@/components/shortcuts/iphone/iphone-link-view";
import { IPHONE_LINK_COPY } from "@/constants/shortcuts/setup";
import { publicOrigin } from "@/lib/app/public-origin";
import { shortcutInstallUrls } from "@/lib/shortcuts/config";
import { detectIosGeneration } from "@/lib/shortcuts/ios-version";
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

  const [origin, requestHeaders] = await Promise.all([publicOrigin(), headers()]);

  return (
    <IphoneLinkView
      link={personalLink(origin, key)}
      installUrls={shortcutInstallUrls(origin)}
      initialGeneration={detectIosGeneration(requestHeaders.get("user-agent"))}
    />
  );
}
