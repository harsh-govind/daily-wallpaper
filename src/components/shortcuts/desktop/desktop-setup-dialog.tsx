"use client";

import { Loader2, Monitor } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { CommandBlock } from "@/components/shortcuts/desktop/command-block";
import { SetupStatus } from "@/components/shortcuts/setup/setup-status";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Segmented } from "@/components/ui/segmented";
import { DESKTOP_SETUP } from "@/constants/shortcuts/desktop";
import { desktopCommands, detectDesktopPlatform } from "@/lib/shortcuts/desktop-scripts";
import { activateWallpaper } from "@/lib/wallpapers/api-client";
import type { DesktopSetupDialogProps } from "@/types/components/shortcuts";
import type { DesktopPlatform } from "@/types/shortcuts/desktop";

export function DesktopSetupDialog({ name, wallpaperId, setup, open, onOpenChange }: DesktopSetupDialogProps) {
  const router = useRouter();
  const [platform, setPlatform] = useState<DesktopPlatform>(() =>
    typeof navigator === "undefined" ? "macos" : detectDesktopPlatform(navigator.userAgent),
  );
  const [activatedId, setActivatedId] = useState<string | null>(null);
  const [activating, setActivating] = useState(false);
  const commands = setup.device ? desktopCommands(platform, setup.origin, setup.device.key) : null;
  const active =
    Boolean(wallpaperId) && (activatedId === wallpaperId || setup.device?.activeDesktopWallpaperId === wallpaperId);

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
      toast.error(caught instanceof Error ? caught.message : DESKTOP_SETUP.useFailed);
    } finally {
      setActivating(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{DESKTOP_SETUP.title}</DialogTitle>
          <DialogDescription className="truncate">{name}</DialogDescription>
        </DialogHeader>

        <section className="flex flex-col gap-3">
          <h3 className="text-base font-semibold">1. {DESKTOP_SETUP.useStep}</h3>
          {active ? (
            <SetupStatus title={DESKTOP_SETUP.inUse} note={DESKTOP_SETUP.inUseNote} />
          ) : (
            <Button size="lg" onClick={activate} disabled={activating || !wallpaperId}>
              {activating ? <Loader2 className="animate-spin" /> : <Monitor />}
              {activating ? DESKTOP_SETUP.using : DESKTOP_SETUP.use}
            </Button>
          )}
        </section>

        {commands ? (
          <section className="flex flex-col gap-3">
            <h3 className="text-base font-semibold">2. {DESKTOP_SETUP.installStep}</h3>
            <Segmented
              value={platform}
              onValueChange={setPlatform}
              options={DESKTOP_SETUP.platforms}
              label={DESKTOP_SETUP.platformLabel}
            />
            <p className="leading-relaxed">{DESKTOP_SETUP.installHint[platform]}</p>
            <CommandBlock label={DESKTOP_SETUP.installStep} command={commands.install} />
            <p className="leading-relaxed text-muted-foreground">{DESKTOP_SETUP.refreshNote}</p>
            {platform === "macos" ? (
              <p className="leading-relaxed text-muted-foreground">{DESKTOP_SETUP.spacesNote}</p>
            ) : null}
            <details>
              <summary className="flex h-10 cursor-pointer items-center rounded-lg font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
                {DESKTOP_SETUP.uninstall}
              </summary>
              <div className="mt-2">
                <CommandBlock label={DESKTOP_SETUP.uninstall} command={commands.uninstall} />
              </div>
            </details>
          </section>
        ) : null}

        <div className="flex justify-end">
          <Button variant={active ? "default" : "outline"} onClick={() => onOpenChange(false)}>
            {DESKTOP_SETUP.done}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
