"use client";

import { Check, Copy, ExternalLink } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { LABEL_CLASS } from "@/constants/app/shell";
import { IPHONE_LINK_COPY, SETUP_WIZARD } from "@/constants/shortcuts/setup";
import { COPY_FEEDBACK_MS } from "@/constants/templates/studio";
import { cn } from "@/lib/utils";
import type { IphoneLinkViewProps } from "@/types/components/shortcuts";

export function IphoneLinkView({ link, installUrl }: IphoneLinkViewProps) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link);
      return true;
    } catch {
      toast.error(IPHONE_LINK_COPY.copyFailed);
      return false;
    }
  }

  async function copyOnly() {
    if (await copyLink()) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), COPY_FEEDBACK_MS);
    }
  }

  async function copyAndInstall() {
    if (await copyLink()) {
      toast.success(SETUP_WIZARD.linkCopied);
      window.location.href = installUrl;
    }
  }

  return (
    <PageShell>
      <section className="flex max-w-xl flex-col gap-6 pt-10 md:pt-14">
        <p className={cn(LABEL_CLASS, "border-t border-foreground pt-2 text-muted-foreground")}>{IPHONE_LINK_COPY.label}</p>
        <h1 className="text-[clamp(40px,9vw,72px)] leading-[0.95] font-extrabold tracking-[-0.05em]">{IPHONE_LINK_COPY.title}</h1>
        <p className="text-[17px] leading-relaxed text-muted-foreground">{IPHONE_LINK_COPY.lead}</p>
        <Button variant="signal" size="lg" className="h-12 text-base font-bold" onClick={copyAndInstall}>
          <ExternalLink />
          {IPHONE_LINK_COPY.action}
        </Button>
        <div className="flex flex-col gap-2 border-t-2 border-foreground pt-3">
          <p className={cn(LABEL_CLASS, "text-muted-foreground")}>{IPHONE_LINK_COPY.linkLabel}</p>
          <code className="font-mono text-sm break-all select-all">{link}</code>
          <Button variant="outline" className="self-start" onClick={copyOnly}>
            {copied ? <Check /> : <Copy />}
            {copied ? IPHONE_LINK_COPY.copied : IPHONE_LINK_COPY.copy}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">{IPHONE_LINK_COPY.next}</p>
      </section>
    </PageShell>
  );
}
