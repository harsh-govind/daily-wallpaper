"use client";

import { ExternalLink } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

import { CopyLineButton } from "@/components/landing/copy-line-button";
import { SAFARI_SCHEME_PREFIX, SETUP_PANEL_COPY, SETUP_STEP_ACTIONS } from "@/constants/landing/sections";
import { SETUP_QR, SHORTCUTS_URLS } from "@/constants/shortcuts/setup";
import { useLandingEnvironment } from "@/hooks/landing/use-landing-environment";
import { usePageUrl } from "@/hooks/landing/use-page-url";
import { isIos } from "@/lib/landing/environment";
import { cn } from "@/lib/utils";
import type { LandingEnvironment } from "@/types/landing/environment";
import type { SetupActionsProps, SetupOptionProps } from "@/types/landing/sections";

function openInSafari() {
  window.location.href = `${SAFARI_SCHEME_PREFIX}${window.location.href}`;
}

function InstallQr({ installUrl, className }: SetupOptionProps) {
  return (
    <figure className={cn("flex flex-col items-start gap-3", className)}>
      <div className="rounded-[14px] bg-white p-3 wallpaper-outline">
        <QRCodeSVG
          value={installUrl}
          size={SETUP_QR.size}
          level={SETUP_QR.level}
          marginSize={0}
          title={SETUP_PANEL_COPY.qrTitle}
        />
      </div>
      <figcaption className="max-w-[32ch] text-[15px] leading-[1.55] text-lp-ink-2">{SETUP_PANEL_COPY.qrCaption}</figcaption>
    </figure>
  );
}

function IosButtons({ installUrl, className }: SetupOptionProps) {
  return (
    <div className={cn("flex flex-col items-start gap-3", className)}>
      <p className="text-[15px] leading-[1.55] text-lp-ink-2">{SETUP_PANEL_COPY.iosLead}</p>
      <div className="flex flex-wrap gap-3">
        <a
          href={installUrl}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-lp-ink px-5 text-[15px] font-medium text-lp-bg transition-[background-color,scale] duration-120 ease-lp-out [text-box:trim-both_cap_alphabetic] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lp-focus pointer-fine:hover:bg-lp-ink/85"
        >
          <ExternalLink aria-hidden className="size-4" />
          {SETUP_STEP_ACTIONS.install ?? SETUP_PANEL_COPY.qrTitle}
        </a>
        {SETUP_STEP_ACTIONS.automate ? (
          <a
            href={SHORTCUTS_URLS.createAutomation}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-lp-line px-5 text-[15px] font-medium text-lp-ink transition-[background-color,scale] duration-120 ease-lp-out [text-box:trim-both_cap_alphabetic] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lp-focus pointer-fine:hover:bg-lp-surface"
          >
            {SETUP_STEP_ACTIONS.automate}
          </a>
        ) : null}
      </div>
    </div>
  );
}

function InAppEscape() {
  const pageUrl = usePageUrl();

  return (
    <div className="flex flex-col items-start gap-3">
      <p className="text-[17px] leading-[1.4] font-semibold text-lp-ink">{SETUP_PANEL_COPY.inAppTitle}</p>
      <p className="max-w-[44ch] text-[15px] leading-[1.55] text-pretty text-lp-ink-2">{SETUP_PANEL_COPY.inAppBody}</p>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={openInSafari}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-lp-ink px-5 text-[15px] font-medium text-lp-bg transition-[background-color,scale] duration-120 ease-lp-out [text-box:trim-both_cap_alphabetic] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lp-focus pointer-fine:hover:bg-lp-ink/85"
        >
          <ExternalLink aria-hidden className="size-4" />
          {SETUP_PANEL_COPY.openInSafari}
        </button>
        {pageUrl ? (
          <CopyLineButton text={pageUrl} label={SETUP_PANEL_COPY.copyLink} className="size-11 border border-lp-line" />
        ) : null}
      </div>
    </div>
  );
}

export function SetupActions({ installUrl }: SetupActionsProps) {
  const environment: LandingEnvironment | null = useLandingEnvironment();

  if (environment === "ios-in-app") {
    return <InAppEscape />;
  }

  if (environment && isIos(environment)) {
    return <IosButtons installUrl={installUrl} />;
  }

  if (environment === "android" || environment === "android-in-app") {
    return (
      <div className="flex flex-col items-start gap-2">
        <p className="text-[17px] leading-[1.4] font-semibold text-lp-ink">{SETUP_PANEL_COPY.androidTitle}</p>
        <p className="max-w-[44ch] text-[15px] leading-[1.55] text-pretty text-lp-ink-2">{SETUP_PANEL_COPY.androidBody}</p>
      </div>
    );
  }

  return <InstallQr installUrl={installUrl} />;
}
