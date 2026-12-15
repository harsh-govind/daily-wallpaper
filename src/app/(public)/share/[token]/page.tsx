import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ShareView } from "@/components/share/share-view";
import { APP_NAME } from "@/constants/app/site";
import { SHARE_CARD_TIME_ZONE } from "@/constants/share/card";
import { SHARE_PAGE_COPY } from "@/constants/share/copy";
import { shareStat } from "@/lib/share/card";
import { decodeShareToken } from "@/lib/share/token";
import { todayInTimeZone } from "@/lib/utils/date";
import { visitorToday } from "@/services/landing/visitor";
import type { ShareRouteParams } from "@/types/share/card";

export async function generateMetadata({ params }: ShareRouteParams): Promise<Metadata> {
  const payload = decodeShareToken((await params).token);
  const stat = payload ? shareStat(payload, todayInTimeZone(SHARE_CARD_TIME_ZONE)) : null;

  if (!stat) {
    return { title: SHARE_PAGE_COPY.notFound, robots: { index: false } };
  }

  const title = `${stat.headline} ${stat.detail}`;

  return {
    title,
    description: stat.postText,
    robots: { index: false, follow: true },
    openGraph: { type: "website", siteName: APP_NAME, title, description: stat.postText },
    twitter: { card: "summary_large_image", title, description: stat.postText },
  };
}

export default async function ShareRoute({ params }: ShareRouteParams) {
  const { token } = await params;
  const payload = decodeShareToken(token);
  const { todayKey, timeZone } = await visitorToday();
  const stat = payload ? shareStat(payload, todayKey) : null;

  if (!payload || !stat) {
    notFound();
  }

  return <ShareView token={token} payload={payload} stat={stat} todayKey={todayKey} timeZone={timeZone} />;
}
