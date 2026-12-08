"use client";

import { Check, Copy, Download } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { COPY_FEEDBACK_MS } from "@/constants/templates/studio";
import type { ExportPanelProps } from "@/types/components/templates";

export function ExportPanel({ canDownload, onDownload, shareUrl, linkNote }: ExportPanelProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    if (!shareUrl) {
      return;
    }

    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), COPY_FEEDBACK_MS);
  }

  return (
    <div className="flex w-full max-w-[320px] flex-col gap-4">
      <div className="grid grid-cols-2 gap-2">
        <Button size="lg" onClick={onDownload} disabled={!canDownload}>
          <Download />
          Download
        </Button>
        <Button size="lg" variant="outline" onClick={copy} disabled={!shareUrl}>
          {copied ? <Check /> : <Copy />}
          {copied ? "Copied" : "Copy URL"}
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">{linkNote}</p>
      <details className="rounded-lg border px-3 py-2 text-xs text-muted-foreground">
        <summary className="cursor-pointer text-foreground">Update it automatically every day</summary>
        <ol className="mt-2 list-decimal space-y-1 pl-4">
          <li>Copy the URL above.</li>
          <li>In Shortcuts, create a Personal Automation: Time of Day, 00:01, Daily, Run Immediately.</li>
          <li>Add “Get Contents of URL” and paste the URL.</li>
          <li>Add “Set Wallpaper Photo”, choose Lock Screen, and turn off Show Preview and Crop to Subject.</li>
        </ol>
      </details>
      <p className="text-xs text-muted-foreground">
        Manual: save the image, then Settings → Wallpaper → Add New Wallpaper → Photos. Turn off
        Perspective Zoom so nothing shifts.
      </p>
    </div>
  );
}
