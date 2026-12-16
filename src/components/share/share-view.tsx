import Image from "next/image";
import Link from "next/link";

import { LiveLockScreen } from "@/components/landing/live-lock-screen";
import { TimeZoneSync } from "@/components/landing/time-zone-sync";
import { PageShell } from "@/components/layout/page-shell";
import { ShareActionRow } from "@/components/share/share-actions";
import { ShareDevice } from "@/components/share/share-device";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/app/routes";
import { LABEL_CLASS } from "@/constants/app/shell";
import { SHARE_PAGE_COPY } from "@/constants/share/copy";
import { shareDevice, shareRenderPath, shareStatEm } from "@/lib/share/card";
import { cn } from "@/lib/utils";
import { formatLongDate } from "@/lib/utils/date";
import type { ShareStatStyle, ShareViewProps } from "@/types/share/card";
import { SignalStop } from "@/components/brand/signal-stop";

export function ShareView({ token, payload, stat, todayKey, timeZone }: ShareViewProps) {
  const device = shareDevice(payload);
  const statStyle: ShareStatStyle = { "--stat-em": shareStatEm(stat) };

  return (
    <PageShell className="pt-10 md:pt-14">
      <TimeZoneSync todayKey={todayKey} />
      <div className="grid grid-cols-1 gap-x-5 gap-y-14 md:grid-cols-12">
        <div className="flex min-w-0 flex-col items-start gap-8 md:col-span-7">
          <div className={cn(LABEL_CLASS, "flex w-full flex-wrap justify-between gap-4 border-t border-foreground pt-2 text-muted-foreground")}>
            <span>{stat.templateName}</span>
            <span>{formatLongDate(todayKey)}</span>
          </div>
          <div className="@container w-full">
            <h1
              style={statStyle}
              className="text-[length:min(120px,calc(100cqi/var(--stat-em)))] leading-[0.9] font-black tracking-[-0.05em]"
            >
              <span className="block">
                {stat.headline}
                <SignalStop />
              </span>{" "}
              <span className="mt-2 block text-[0.5em] font-extrabold tracking-[-0.04em] text-muted-foreground">{stat.detail}</span>
            </h1>
          </div>
          <p className="max-w-[34em] text-lg leading-relaxed text-pretty">{SHARE_PAGE_COPY.lead[stat.kind](stat.templateName)}</p>
          <div className="flex flex-col items-start gap-3">
            <Button variant="signal" size="lg" asChild>
              <Link href={ROUTES.landing}>{SHARE_PAGE_COPY.cta}</Link>
            </Button>
            <p className="max-w-[40em] text-[13px] leading-normal text-muted-foreground">{SHARE_PAGE_COPY.ctaNote}</p>
          </div>
          <div className="w-full border-t border-border pt-5">
            <ShareActionRow token={token} todayKey={todayKey} />
          </div>
          {stat.kind === "birthday" ? (
            <p className="text-[13px] leading-normal text-muted-foreground">{SHARE_PAGE_COPY.rounded}</p>
          ) : null}
        </div>
        <figure className="flex min-w-0 flex-col items-center gap-3 md:col-span-4 md:col-start-9 md:items-end">
          <ShareDevice device={device} label={SHARE_PAGE_COPY.phoneLabel(stat.templateName)} className="w-[78vw] sm:w-full">
            <Image
              src={shareRenderPath(payload, timeZone)}
              alt=""
              fill
              unoptimized
              priority
              sizes="(min-width: 768px) 30vw, 78vw"
              className="object-cover"
            />
            <LiveLockScreen device={device} />
          </ShareDevice>
          <figcaption className={cn(LABEL_CLASS, "text-muted-foreground")}>{stat.templateName}</figcaption>
        </figure>
      </div>
    </PageShell>
  );
}
