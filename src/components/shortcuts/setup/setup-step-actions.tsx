"use client";

import { Check, Copy, ExternalLink, Loader2, Smartphone } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { LABEL_CLASS } from "@/constants/app/shell";
import { SETUP_QR, SETUP_WIZARD } from "@/constants/shortcuts/setup";
import { COPY_FEEDBACK_MS } from "@/constants/templates/studio";
import { cn } from "@/lib/utils";
import type { PersonalLinkLineProps, SetupLinkActionProps, SetupStepActionsProps } from "@/types/components/shortcuts";

function SetupLinkAction({ href, label, hint }: SetupLinkActionProps) {
  return (
    <>
      <div className="hidden flex-col items-center gap-2 sm:flex">
        <div className="border border-foreground bg-white p-3">
          <QRCodeSVG value={href} size={SETUP_QR.size} level={SETUP_QR.level} marginSize={0} title={label} />
        </div>
        <p className="max-w-[36ch] text-center text-xs text-muted-foreground">{hint}</p>
      </div>
      <Button asChild variant="signal" size="lg" className="sm:hidden">
        <a href={href}>
          <ExternalLink />
          {label}
        </a>
      </Button>
    </>
  );
}

function PersonalLinkLine({ link }: PersonalLinkLineProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      window.setTimeout(() => setCopied(false), COPY_FEEDBACK_MS);
    } catch {
      toast.error(SETUP_WIZARD.copyFailed);
    }
  }

  return (
    <div className="flex flex-col gap-1.5 border-t border-border pt-3">
      <p className={cn(LABEL_CLASS, "text-muted-foreground")}>{SETUP_WIZARD.personalLabel}</p>
      <div className="flex items-center gap-2">
        <code className="min-w-0 flex-1 truncate font-mono text-xs">{link}</code>
        <Button size="sm" variant="outline" onClick={copy}>
          {copied ? <Check /> : <Copy />}
          {copied ? SETUP_WIZARD.copied : SETUP_WIZARD.copyLink}
        </Button>
      </div>
    </div>
  );
}

export function SetupStepActions({ step, links, active, activating, onActivate }: SetupStepActionsProps) {
  async function copyAndInstall() {
    try {
      await navigator.clipboard.writeText(links.personal);
      toast.success(SETUP_WIZARD.linkCopied);
    } catch {
      toast.error(SETUP_WIZARD.copyFailed);
      return;
    }

    window.location.href = links.install;
  }

  if (step.id === "install") {
    return (
      <>
        <div className="hidden flex-col items-center gap-2 sm:flex">
          <div className="border border-foreground bg-white p-3">
            <QRCodeSVG value={links.phone} size={SETUP_QR.size} level={SETUP_QR.level} marginSize={0} title={step.title} />
          </div>
          <p className="max-w-[36ch] text-center text-xs text-muted-foreground">{SETUP_WIZARD.phoneScanHint}</p>
        </div>
        <Button variant="signal" size="lg" className="sm:hidden" onClick={copyAndInstall}>
          <ExternalLink />
          {step.action}
        </Button>
        <PersonalLinkLine link={links.personal} />
      </>
    );
  }

  if (step.id === "use") {
    return active ? (
      <>
        <div className="flex items-start gap-3 border-t-2 border-foreground pt-3">
          <span className="mt-1 size-2.5 shrink-0 bg-signal" aria-hidden />
          <div>
            <p className={LABEL_CLASS}>{SETUP_WIZARD.inUse}</p>
            <p className="mt-1 text-sm text-muted-foreground">{SETUP_WIZARD.inUseNote}</p>
          </div>
        </div>
        <SetupLinkAction href={links.run} label={step.action} hint={SETUP_WIZARD.scanHint} />
      </>
    ) : (
      <Button variant="signal" size="lg" onClick={onActivate} disabled={activating}>
        {activating ? <Loader2 className="animate-spin" /> : <Smartphone />}
        {activating ? SETUP_WIZARD.using : SETUP_WIZARD.use}
      </Button>
    );
  }

  if (step.id === "automate") {
    return <SetupLinkAction href={links.automate} label={step.action} hint={SETUP_WIZARD.scanHint} />;
  }

  return null;
}
