"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { IPHONE_LINK_COPY } from "@/constants/shortcuts/setup";
import { COPY_FEEDBACK_MS } from "@/constants/templates/studio";
import type { CopyBlockProps } from "@/types/components/shortcuts";

export function CopyBlock({ label, text }: CopyBlockProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), COPY_FEEDBACK_MS);
    } catch {
      toast.error(IPHONE_LINK_COPY.copyFailed);
    }
  }

  return (
    <div className="flex flex-col gap-2 rounded-2xl bg-muted p-4">
      <p className="text-sm font-medium">{label}</p>
      <code className="font-mono text-[13px] break-words whitespace-pre-wrap text-muted-foreground select-all">{text}</code>
      <Button variant="outline" size="sm" className="mt-1 self-start" onClick={copy}>
        {copied ? <Check /> : <Copy />}
        {copied ? IPHONE_LINK_COPY.copied : IPHONE_LINK_COPY.copy}
      </Button>
    </div>
  );
}
