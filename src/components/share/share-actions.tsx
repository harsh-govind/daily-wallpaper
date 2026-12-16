"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { SITE_URL } from "@/constants/app/site";
import { SHARE_IMAGE_TYPE, SHARE_SHEET_COPY } from "@/constants/share/copy";
import { usePageUrl } from "@/hooks/landing/use-page-url";
import { shareImagePath } from "@/lib/app/routes";
import { shareStat, shareUrl, xIntentUrl } from "@/lib/share/card";
import { decodeShareToken } from "@/lib/share/token";
import { cn } from "@/lib/utils";
import type { ShareActionsProps, ShareSheetStatus } from "@/types/share/card";

async function fetchCard(url: string) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(SHARE_SHEET_COPY.fetchFailed);
  }

  return response.blob();
}

export function ShareActionRow({ token, todayKey, className }: ShareActionsProps) {
  const pageUrl = usePageUrl();
  const stat = useMemo(() => {
    const payload = decodeShareToken(token);
    return payload ? shareStat(payload, todayKey) : null;
  }, [token, todayKey]);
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
        <Button variant="outline" onClick={copyImage}>
          {SHARE_SHEET_COPY.copyImage}
        </Button>
        <Button variant="outline" asChild>
          <a href={xIntentUrl(stat?.postText ?? "", link)} target="_blank" rel="noreferrer">
            {SHARE_SHEET_COPY.postOnX}
          </a>
        </Button>
        <Button variant="outline" onClick={copyLink}>
          {SHARE_SHEET_COPY.copyLink}
        </Button>
      </div>
      <p aria-live="polite" className="min-h-5 text-[13px] text-muted-foreground">
        {SHARE_SHEET_COPY.status[status]}
      </p>
    </div>
  );
}
