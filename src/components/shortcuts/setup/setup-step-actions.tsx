"use client";

import { Check, Copy, ExternalLink, Loader2, Smartphone } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useState } from "react";
import { toast } from "sonner";

import { SetupStatus } from "@/components/shortcuts/setup/setup-status";
import { Button } from "@/components/ui/button";
import { SETUP_QR, SETUP_WIZARD } from "@/constants/shortcuts/setup";
import { COPY_FEEDBACK_MS } from "@/constants/templates/studio";
import type { PersonalLinkLineProps, SetupLinkActionProps, SetupStepActionsProps } from "@/types/components/shortcuts";

function SetupLinkAction({ href, label, hint }: SetupLinkActionProps) {
  return (
    <>
      <div className="hidden flex-col items-center gap-3 sm:flex">
        <div className="rounded-2xl border border-border bg-white p-4">
          <QRCodeSVG value={href} size={SETUP_QR.size} level={SETUP_QR.level} marginSize={0} title={label} />
        </div>
        <p className="max-w-[36ch] text-center text-sm text-pretty text-muted-foreground">{hint}</p>
      </div>
      <Button asChild size="lg" className="sm:hidden">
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
    <div className="flex items-center gap-3 rounded-xl bg-muted p-3 pl-4 dark:bg-background">
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium">{SETUP_WIZARD.personalLabel}</p>
        <code className="mt-0.5 block truncate font-mono text-[13px] text-muted-foreground">{link}</code>
      </div>
      <Button size="sm" variant="outline" onClick={copy}>
        {copied ? <Check /> : <Copy />}
        {copied ? SETUP_WIZARD.copied : SETUP_WIZARD.copyLink}
      </Button>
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
        <div className="hidden flex-col items-center gap-3 sm:flex">
          <div className="rounded-2xl border border-border bg-white p-4">
            <QRCodeSVG value={links.phone} size={SETUP_QR.size} level={SETUP_QR.level} marginSize={0} title={step.title} />
          </div>
          <p className="max-w-[36ch] text-center text-sm text-pretty text-muted-foreground">{SETUP_WIZARD.phoneScanHint}</p>
        </div>
        <Button size="lg" className="sm:hidden" onClick={copyAndInstall}>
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
        <SetupStatus title={SETUP_WIZARD.inUse} note={SETUP_WIZARD.inUseNote} />
        <SetupLinkAction href={links.run} label={step.action} hint={SETUP_WIZARD.scanHint} />
      </>
    ) : (
      <Button size="lg" onClick={onActivate} disabled={activating}>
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
