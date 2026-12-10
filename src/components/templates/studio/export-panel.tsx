"use client";

import { Check, Copy, Download, HelpCircle, Loader2, QrCode } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { GoogleLoginButton } from "@/components/auth/google-login-button";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ROUTES } from "@/constants/app/routes";
import { COPY_FEEDBACK_MS, STUDIO_MESSAGES } from "@/constants/templates/studio";
import { copyDeferredText } from "@/lib/browser/clipboard";
import type { ExportPanelProps } from "@/types/components/templates";

export function ExportPanel({
  canDownload,
  onDownload,
  canCopy,
  onCopyUrl,
  onSetUpPhone,
  settingUpPhone,
  linkNote,
  requiresSignIn,
}: ExportPanelProps) {
  const [copyState, setCopyState] = useState<"idle" | "copying" | "copied">("idle");
  const [copyError, setCopyError] = useState<string | null>(null);

  async function copy() {
    setCopyState("copying");
    setCopyError(null);

    try {
      await copyDeferredText(onCopyUrl());
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), COPY_FEEDBACK_MS);
    } catch (caught) {
      setCopyState("idle");
      setCopyError(caught instanceof Error ? caught.message : STUDIO_MESSAGES.copyFailed);
    }
  }

  return (
    <div className="flex w-full max-w-[320px] flex-col gap-2">
      <div className="grid grid-cols-2 gap-2">
        <Button size="lg" variant="outline" onClick={onDownload} disabled={!canDownload}>
          <Download />
          Download
        </Button>
        {requiresSignIn ? (
          <GoogleLoginButton label="Get URL" size="lg" className="h-10 px-4" returnHere />
        ) : (
          <Button size="lg" onClick={copy} disabled={!canCopy || copyState === "copying"}>
            {copyState === "copying" ? <Loader2 className="animate-spin" /> : copyState === "copied" ? <Check /> : <Copy />}
            {copyState === "copying" ? "Saving…" : copyState === "copied" ? "Copied" : "Copy URL"}
          </Button>
        )}
      </div>
      {requiresSignIn ? null : (
        <Button variant="outline" onClick={onSetUpPhone} disabled={!canCopy || settingUpPhone}>
          {settingUpPhone ? <Loader2 className="animate-spin" /> : <QrCode />}
          {settingUpPhone ? "Saving…" : "Set up on iPhone"}
        </Button>
      )}
      {copyError ? <p role="alert" className="text-xs text-destructive">{copyError}</p> : null}
      <p className="text-xs text-muted-foreground">{linkNote}</p>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="sm" className="self-start px-0 text-xs text-muted-foreground hover:bg-transparent">
            <HelpCircle />
            How to update it automatically every day
          </Button>
        </PopoverTrigger>
        <PopoverContent side="top" align="start" className="w-80 text-xs text-muted-foreground">
          <ol className="list-decimal space-y-1 pl-4">
            <li>Copy the URL above.</li>
            <li>In Shortcuts, create a Personal Automation: Time of Day, 00:01, Daily, Run Immediately.</li>
            <li>Add “Get Contents of URL” and paste the URL.</li>
            <li>Add “Set Wallpaper Photo”, choose Lock Screen, and turn off Show Preview and Crop to Subject.</li>
          </ol>
          <p className="mt-3">
            Manual: save the image, then Settings → Wallpaper → Add New Wallpaper → Photos. Turn off Perspective
            Zoom so nothing shifts.
          </p>
          <Link href={ROUTES.guide} target="_blank" className="mt-3 inline-block font-medium text-foreground underline-offset-4 hover:underline">
            Full setup guide
          </Link>
        </PopoverContent>
      </Popover>
    </div>
  );
}
