"use client";

import Image from "next/image";
import { useId, useMemo, useState } from "react";

import { OG_IMAGE_SIZE, SITE_URL } from "@/constants/app/site";
import { HERO_BUTTON_CLASSES } from "@/constants/landing/hero";
import { SHARE_IMAGE_TYPE, SHARE_SHEET_COPY } from "@/constants/share/copy";
import { usePageUrl } from "@/hooks/landing/use-page-url";
import { shareImagePath } from "@/lib/app/routes";
import { shareStat, shareUrl, xIntentUrl } from "@/lib/share/card";
import { decodeShareToken } from "@/lib/share/token";
import { cn } from "@/lib/utils";
import type { ShareActionsProps, ShareSheetProps, ShareSheetStatus } from "@/types/share/card";

function useShareStat(token: string, todayKey: string) {
  return useMemo(() => {
    const payload = decodeShareToken(token);
    return payload ? shareStat(payload, todayKey) : null;
  }, [token, todayKey]);
}

async function fetchCard(url: string) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(SHARE_SHEET_COPY.fetchFailed);
  }

  return response.blob();
}

export function ShareActions({ token, todayKey, className }: ShareActionsProps) {
  const pageUrl = usePageUrl();
  const stat = useShareStat(token, todayKey);
  const [status, setStatus] = useState<ShareSheetStatus>("idle");
  const origin = pageUrl ? new URL(pageUrl).origin : SITE_URL;
  const link = shareUrl(origin, token, todayKey);

  async function copyImage() {
    try {
      await navigator.clipboard.write([new ClipboardItem({ [SHARE_IMAGE_TYPE]: fetchCard(shareImagePath(token)) })]);
      setStatus("image");
    } catch {
      setStatus("imageFailed");
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link);
      setStatus("link");
    } catch {
      setStatus("linkFailed");
    }
  }

  return (
    <div className={cn("flex flex-col items-start gap-3", className)}>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={copyImage} className={HERO_BUTTON_CLASSES.secondary}>
          <span className={HERO_BUTTON_CLASSES.label}>{SHARE_SHEET_COPY.copyImage}</span>
        </button>
        <a
          href={xIntentUrl(stat?.postText ?? "", link)}
          target="_blank"
          rel="noreferrer"
          className={HERO_BUTTON_CLASSES.secondary}
        >
          <span className={HERO_BUTTON_CLASSES.label}>{SHARE_SHEET_COPY.postOnX}</span>
        </a>
        <button type="button" onClick={copyLink} className={HERO_BUTTON_CLASSES.secondary}>
          <span className={HERO_BUTTON_CLASSES.label}>{SHARE_SHEET_COPY.copyLink}</span>
        </button>
      </div>
      <p aria-live="polite" className="min-h-5 text-[13px] leading-normal text-lp-ink-2">
        {SHARE_SHEET_COPY.status[status]}
      </p>
    </div>
  );
}

export function ShareSheet({ token, todayKey, label }: ShareSheetProps) {
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const stat = useShareStat(token, todayKey);

  return (
    <div className="flex w-full flex-col items-start gap-4">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
        className="rounded-sm text-[15px] font-medium text-lp-ink underline decoration-lp-line underline-offset-4 transition-[text-decoration-color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lp-focus pointer-fine:hover:decoration-lp-ink"
      >
        {label}
      </button>
      {open ? (
        <div id={panelId} className="flex w-full max-w-[34rem] flex-col gap-4">
          <Image
            src={shareImagePath(token)}
            alt={stat?.alt ?? ""}
            width={OG_IMAGE_SIZE.width}
            height={OG_IMAGE_SIZE.height}
            unoptimized
            className="h-auto w-full rounded-[10px] bg-lp-frame wallpaper-outline"
          />
          <ShareActions token={token} todayKey={todayKey} />
        </div>
      ) : null}
    </div>
  );
}
