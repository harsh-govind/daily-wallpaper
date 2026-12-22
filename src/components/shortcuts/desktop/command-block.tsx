"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { DESKTOP_SETUP } from "@/constants/shortcuts/desktop";
import { COPY_FEEDBACK_MS } from "@/constants/templates/studio";
import type { CommandBlockProps } from "@/types/components/shortcuts";

export function CommandBlock({ label, command }: CommandBlockProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), COPY_FEEDBACK_MS);
    } catch {
      toast.error(DESKTOP_SETUP.copyFailed);
    }
  }

  return (
    <div className="flex flex-col gap-3 rounded-xl bg-muted p-3 dark:bg-background">
      <code translate="no" aria-label={label} className="block px-1 pt-1 font-mono text-[13px] leading-relaxed break-all select-all">
        {command}
      </code>
      <Button size="sm" variant="outline" className="self-start" onClick={copy}>
        {copied ? <Check /> : <Copy />}
        <span aria-live="polite">{copied ? DESKTOP_SETUP.copied : DESKTOP_SETUP.copy}</span>
      </Button>
    </div>
  );
}
