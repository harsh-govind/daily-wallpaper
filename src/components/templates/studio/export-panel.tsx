"use client";

import { Check, Copy, Download, HelpCircle } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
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
    <div className="flex w-full max-w-[320px] flex-col gap-2">
      <div className="grid grid-cols-2 gap-2">
        <Button size="lg" variant="outline" onClick={onDownload} disabled={!canDownload}>
          <Download />
          Download
        </Button>
        <Button size="lg" onClick={copy} disabled={!shareUrl}>
          {copied ? <Check /> : <Copy />}
          {copied ? "Copied" : "Copy URL"}
        </Button>
      </div>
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
        </PopoverContent>
      </Popover>
    </div>
  );
}
