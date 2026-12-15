import { headers } from "next/headers";
import { notFound } from "next/navigation";

import { OG_IMAGE_SIZE } from "@/constants/app/site";
import { SHARE_CARD_ALT } from "@/constants/share/card";
import { SHARE_IMAGE_TYPE } from "@/constants/share/copy";
import { clientIpFromHeaders } from "@/lib/security/client-ip";
import { consumeShareCardLimit, readShareCard, renderShareCard } from "@/services/share/card";
import type { ShareRouteParams } from "@/types/share/card";

export const size = OG_IMAGE_SIZE;

export const contentType = SHARE_IMAGE_TYPE;

export const alt = SHARE_CARD_ALT;

export default async function ShareCardImage({ params }: ShareRouteParams) {
  const source = readShareCard((await params).token);

  if (!source) {
    notFound();
  }

  const limit = await consumeShareCardLimit(clientIpFromHeaders(await headers()));

  return renderShareCard(source, limit.allowed);
}
