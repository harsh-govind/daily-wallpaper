import Image from "next/image";
import Link from "next/link";

import { DeviceFrame } from "@/components/landing/device-frame";
import { LandingHeader } from "@/components/landing/landing-header";
import { LandingRoot } from "@/components/landing/landing-root";
import { LiveLockScreen } from "@/components/landing/live-lock-screen";
import { ShareActions } from "@/components/landing/share-sheet";
import { TodaysColour } from "@/components/landing/todays-colour";
import { SiteFooter } from "@/components/layout/site-footer";
import { ROUTES } from "@/constants/app/routes";
import { HERO_BUTTON_CLASSES, HERO_IMAGE_SIZES } from "@/constants/landing/hero";
import { SHARE_PAGE_COPY } from "@/constants/share/copy";
import { hueOfDay } from "@/lib/landing/today";
import { shareDevice, shareRenderPath, shareStatEm } from "@/lib/share/card";
import type { ShareStatStyle, ShareViewProps } from "@/types/share/card";

export function ShareView({ token, payload, stat, todayKey, timeZone }: ShareViewProps) {
  const device = shareDevice(payload);
  const statStyle: ShareStatStyle = { "--stat-em": shareStatEm(stat) };

  return (
    <LandingRoot todayKey={todayKey}>
      <LandingHeader todayKey={todayKey} className="mx-auto max-w-[1440px]" />
      <main
        id="main-content"
        className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 gap-x-6 gap-y-12 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-12 lg:px-12 lg:py-20"
      >
        <div className="flex min-w-0 flex-col items-start gap-8 lg:col-span-6">
          <div className="@container w-full">
            <h1
              style={statStyle}
              className="font-dot-round text-[length:min(112px,calc(100cqi/var(--stat-em)))] leading-[0.92] font-bold tracking-normal text-lp-ink"
            >
              <span className="block">{stat.headline}</span>{" "}
              <span className="block text-[0.62em] text-lp-ink-2">{stat.detail}</span>
            </h1>
          </div>
          <p className="max-w-[60ch] text-[17px] leading-[1.55] text-pretty text-lp-ink-2">
            {SHARE_PAGE_COPY.lead[stat.kind](stat.templateName)}
          </p>
          <div className="flex flex-col items-start gap-3">
            <Link href={ROUTES.landing} className={HERO_BUTTON_CLASSES.primary}>
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-lp-signal" />
              <span className={HERO_BUTTON_CLASSES.label}>{SHARE_PAGE_COPY.cta}</span>
            </Link>
            <p className="max-w-[46ch] text-[13px] leading-normal text-pretty text-lp-ink-2">{SHARE_PAGE_COPY.ctaNote}</p>
          </div>
          <ShareActions token={token} todayKey={todayKey} />
          {stat.kind === "birthday" ? (
            <p className="max-w-[60ch] font-mono text-[13px] leading-normal text-lp-ink-2">{SHARE_PAGE_COPY.rounded}</p>
          ) : null}
        </div>
        <div className="flex min-w-0 justify-center md:items-start lg:col-span-4 lg:col-start-8">
          <DeviceFrame device={device} label={SHARE_PAGE_COPY.phoneLabel(stat.templateName)} className="w-[78vw] sm:w-full">
            <Image
              src={shareRenderPath(payload, timeZone)}
              alt=""
              fill
              unoptimized
              priority
              sizes={HERO_IMAGE_SIZES}
              className="object-cover"
            />
            <LiveLockScreen device={device} />
          </DeviceFrame>
        </div>
      </main>
      <SiteFooter className="max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <TodaysColour hue={hueOfDay(todayKey)} />
      </SiteFooter>
    </LandingRoot>
  );
}
