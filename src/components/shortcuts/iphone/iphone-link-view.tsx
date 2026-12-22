"use client";

import { Check, Copy, ExternalLink } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { PageShell } from "@/components/layout/page-shell";
import { SeoSteps } from "@/components/seo/seo-blocks";
import { Button } from "@/components/ui/button";
import { PAGE_TITLE_CLASS } from "@/constants/app/shell";
import { IPHONE_LINK_COPY, SETUP_WIZARD } from "@/constants/shortcuts/setup";
import { COPY_FEEDBACK_MS } from "@/constants/templates/studio";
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
      <section className="mx-auto flex max-w-lg flex-col gap-6">
        <div>
          <h1 className={PAGE_TITLE_CLASS}>{IPHONE_LINK_COPY.title}</h1>
          <p className="mt-3 text-lg leading-relaxed text-pretty text-muted-foreground">{IPHONE_LINK_COPY.lead}</p>
        </div>
        <SeoSteps items={[...IPHONE_LINK_COPY.steps]} />
        <Button size="lg" onClick={copyAndInstall}>
          <ExternalLink />
          {IPHONE_LINK_COPY.action}
        </Button>
        <div className="flex flex-col gap-2 rounded-2xl bg-muted p-4">
          <p className="text-sm font-medium">{IPHONE_LINK_COPY.linkLabel}</p>
          <code className="font-mono text-[13px] break-all text-muted-foreground select-all">{link}</code>
          <Button variant="outline" size="sm" className="mt-1 self-start" onClick={copyOnly}>
            {copied ? <Check /> : <Copy />}
            {copied ? IPHONE_LINK_COPY.copied : IPHONE_LINK_COPY.copy}
          </Button>
        </div>
      </section>
    </PageShell>
  );
}
