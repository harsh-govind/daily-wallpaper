"use client";

import { ExternalLink, Loader2, Smartphone } from "lucide-react";
import { useRouter } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import { useState } from "react";
import { toast } from "sonner";

import { SetupStatus } from "@/components/shortcuts/setup/setup-status";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { SETUP_QR, SETUP_WIZARD } from "@/constants/shortcuts/setup";
import { phoneSetupLink } from "@/lib/shortcuts/links";
import { activateWallpaper } from "@/lib/wallpapers/api-client";
import type { SetupWizardDialogProps } from "@/types/components/shortcuts";

export function SetupWizardDialog({ name, wallpaperId, setup, open, onOpenChange }: SetupWizardDialogProps) {
  const router = useRouter();
  const [activatedId, setActivatedId] = useState<string | null>(null);
  const [activating, setActivating] = useState(false);
  const phoneLink = setup.device ? phoneSetupLink(setup.origin, setup.device.key) : null;
  const active = Boolean(wallpaperId) && (activatedId === wallpaperId || setup.device?.activeWallpaperId === wallpaperId);

  async function activate() {
    if (!wallpaperId) {
      return;
    }

    setActivating(true);

    try {
      await activateWallpaper(wallpaperId);
      setActivatedId(wallpaperId);
      router.refresh();
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : SETUP_WIZARD.useFailed);
    } finally {
      setActivating(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{SETUP_WIZARD.title}</DialogTitle>
          <DialogDescription className="truncate">{name}</DialogDescription>
        </DialogHeader>

        <section className="flex flex-col gap-3">
          <h3 className="text-base font-semibold">1. {SETUP_WIZARD.useStep}</h3>
          {active ? (
            <SetupStatus title={SETUP_WIZARD.inUse} note={SETUP_WIZARD.inUseNote} />
          ) : (
            <Button size="lg" onClick={activate} disabled={activating || !wallpaperId}>
              {activating ? <Loader2 className="animate-spin" /> : <Smartphone />}
              {activating ? SETUP_WIZARD.using : SETUP_WIZARD.use}
            </Button>
          )}
        </section>

        {phoneLink ? (
          <section className="flex flex-col gap-3">
            <h3 className="text-base font-semibold">2. {SETUP_WIZARD.scanStep}</h3>
            <div className="hidden flex-col items-center gap-3 sm:flex">
              <div className="rounded-2xl border border-border bg-white p-4">
                <QRCodeSVG
                  value={phoneLink}
                  size={SETUP_QR.size}
                  level={SETUP_QR.level}
                  marginSize={0}
                  title={SETUP_WIZARD.scanStep}
                />
              </div>
              <p className="max-w-[40ch] text-center text-sm text-pretty text-muted-foreground">{SETUP_WIZARD.scanHint}</p>
            </div>
            <Button asChild size="lg" variant={active ? "default" : "outline"} className="sm:hidden">
              <a href={phoneLink}>
                <ExternalLink />
                {SETUP_WIZARD.openPhonePage}
              </a>
            </Button>
            <p className="text-sm leading-relaxed text-pretty text-muted-foreground">{SETUP_WIZARD.alreadySetUp}</p>
          </section>
        ) : null}

        <div className="flex justify-end">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {SETUP_WIZARD.done}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
