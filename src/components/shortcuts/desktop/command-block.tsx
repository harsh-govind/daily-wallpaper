"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { LABEL_CLASS } from "@/constants/app/shell";
import { DESKTOP_SETUP } from "@/constants/shortcuts/desktop";
import { COPY_FEEDBACK_MS } from "@/constants/templates/studio";
import { cn } from "@/lib/utils";
import type { CommandBlockProps } from "@/types/components/shortcuts";

export function CommandBlock({ label, command }: CommandBlockProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      toast.success(DESKTOP_SETUP.commandCopied);
      window.setTimeout(() => setCopied(false), COPY_FEEDBACK_MS);
    } catch {
      toast.error(DESKTOP_SETUP.copyFailed);
    }
  }

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <p className={cn(LABEL_CLASS, "text-muted-foreground")}>{label}</p>
        <Button size="sm" variant="outline" onClick={copy}>
          {copied ? <Check /> : <Copy />}
          {copied ? DESKTOP_SETUP.copied : DESKTOP_SETUP.copy}
        </Button>
      </div>
      <code className="block border border-foreground bg-paper-2 p-3 font-mono text-xs break-all select-all">{command}</code>
    </div>
  );
}
