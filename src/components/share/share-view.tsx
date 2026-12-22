import Image from "next/image";
import Link from "next/link";

import { LiveLockScreen } from "@/components/landing/live-lock-screen";
import { TimeZoneSync } from "@/components/landing/time-zone-sync";
import { PageShell } from "@/components/layout/page-shell";
import { ShareActionRow } from "@/components/share/share-actions";
import { ShareDevice } from "@/components/share/share-device";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/app/routes";
import { SHARE_PAGE_COPY } from "@/constants/share/copy";
import { shareDevice, shareRenderPath, shareStatEm } from "@/lib/share/card";
import { formatLongDate } from "@/lib/utils/date";
import type { ShareStatStyle, ShareViewProps } from "@/types/share/card";

export function ShareView({ token, payload, stat, todayKey, timeZone }: ShareViewProps) {
  const device = shareDevice(payload);
  const statStyle: ShareStatStyle = { "--stat-em": shareStatEm(stat) };

  return (
    <PageShell>
      <TimeZoneSync todayKey={todayKey} />
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-16">
        <div className="min-w-0">
          <p className="text-sm font-medium text-muted-foreground">
            {stat.templateName}, {formatLongDate(todayKey)}
          </p>
          <div className="@container mt-3 w-full">
            <h1
              style={statStyle}
              className="text-[length:min(88px,calc(100cqi/var(--stat-em)))] leading-none font-bold tracking-[-0.04em]"
            >
              <span className="block">{stat.headline}</span>{" "}
              <span className="mt-2 block text-[0.5em] text-muted-foreground">{stat.detail}</span>
            </h1>
          </div>
          <p className="mt-6 max-w-[34em] text-lg leading-relaxed text-pretty">{SHARE_PAGE_COPY.lead[stat.kind](stat.templateName)}</p>
          <Button size="lg" className="mt-8" asChild>
            <Link href={ROUTES.templates}>{SHARE_PAGE_COPY.cta}</Link>
          </Button>
          <p className="mt-3 max-w-[40em] text-sm leading-relaxed text-muted-foreground">{SHARE_PAGE_COPY.ctaNote}</p>
          <ShareActionRow token={token} todayKey={todayKey} className="mt-10 border-t border-border pt-6" />
          {stat.kind === "birthday" ? (
            <p className="mt-2 text-sm text-muted-foreground">{SHARE_PAGE_COPY.rounded}</p>
          ) : null}
        </div>
        <div className="flex justify-center rounded-3xl bg-muted px-6 py-10">
          <ShareDevice device={device} label={SHARE_PAGE_COPY.phoneLabel(stat.templateName)} className="max-w-64!">
            <Image
              src={shareRenderPath(payload, timeZone)}
              alt=""
              fill
              unoptimized
              priority
              sizes="256px"
              className="object-cover"
            />
            <LiveLockScreen device={device} />
          </ShareDevice>
        </div>
      </div>
    </PageShell>
  );
}
