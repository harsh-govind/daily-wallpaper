"use client";

import { Check, Copy, Download, HelpCircle, Loader2, Monitor, QrCode } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { GoogleLoginButton } from "@/components/auth/google-login-button";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ROUTES } from "@/constants/app/routes";
import { COPY_FEEDBACK_MS, EXPORT_COPY, STUDIO_MESSAGES } from "@/constants/templates/studio";
import { copyDeferredText } from "@/lib/browser/clipboard";
import { cn } from "@/lib/utils";
import type { ExportPanelProps } from "@/types/components/templates";

export function ExportPanel({
  canDownload,
  onDownload,
  canCopy,
  onCopyUrl,
  onSetUpPhone,
  settingUpPhone,
  onDesktop,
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
    <div className="flex w-full flex-col gap-3">
      {requiresSignIn ? (
        <GoogleLoginButton
          label={EXPORT_COPY.getUrl}
          size="lg"
          className="h-12 w-full border-signal bg-signal px-5 text-base font-bold text-signal-foreground hover:bg-signal/90"
          returnHere
        />
      ) : (
        <Button
          size="lg"
          variant="signal"
          className="h-12 w-full text-base font-bold"
          onClick={onSetUpPhone}
          disabled={!canCopy || settingUpPhone}
        >
          {settingUpPhone ? <Loader2 className="animate-spin" /> : onDesktop ? <Monitor /> : <QrCode />}
          {settingUpPhone ? EXPORT_COPY.saving : onDesktop ? EXPORT_COPY.setUpDesktop : EXPORT_COPY.setUpPhone}
        </Button>
      )}
      <div className={cn("grid", requiresSignIn ? "grid-cols-1" : "grid-cols-2")}>
        <Button size="lg" variant="outline" className="h-11" onClick={onDownload} disabled={!canDownload}>
          <Download />
          {EXPORT_COPY.download}
        </Button>
        {requiresSignIn ? null : (
          <Button
            size="lg"
            variant="outline"
            className="h-11 border-l-0"
            onClick={copy}
            disabled={!canCopy || copyState === "copying"}
          >
            {copyState === "copying" ? <Loader2 className="animate-spin" /> : copyState === "copied" ? <Check /> : <Copy />}
            {copyState === "copying" ? EXPORT_COPY.saving : copyState === "copied" ? EXPORT_COPY.copied : EXPORT_COPY.copyUrl}
          </Button>
        )}
      </div>
      {copyError ? <p role="alert" className="text-xs text-destructive">{copyError}</p> : null}
      <p className="text-xs leading-relaxed text-muted-foreground">{linkNote}</p>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="self-start px-0 text-xs font-semibold text-muted-foreground hover:bg-transparent hover:text-signal"
          >
            <HelpCircle />
            {EXPORT_COPY.helpTrigger}
          </Button>
        </PopoverTrigger>
        <PopoverContent side="top" align="start" className="w-80 text-xs text-muted-foreground">
          <ol className="list-decimal space-y-1 pl-4 marker:font-semibold marker:text-foreground">
            {EXPORT_COPY.helpSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="mt-3">{EXPORT_COPY.manual}</p>
          <Link
            href={ROUTES.guide}
            target="_blank"
            className="mt-3 inline-block font-semibold text-foreground underline decoration-1 underline-offset-4 hover:text-signal"
          >
            {EXPORT_COPY.guideLink}
          </Link>
        </PopoverContent>
      </Popover>
    </div>
  );
}
