"use client";

import { Loader2, Monitor } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { CommandBlock } from "@/components/shortcuts/desktop/command-block";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { LABEL_CLASS } from "@/constants/app/shell";
import { DESKTOP_SETUP } from "@/constants/shortcuts/desktop";
import { desktopCommands, detectDesktopPlatform, isDesktopPlatform } from "@/lib/shortcuts/desktop-scripts";
import { cn } from "@/lib/utils";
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
        <DialogHeader className="border-b-2 border-foreground pb-3">
          <DialogTitle className="text-2xl font-extrabold tracking-[-0.04em]">{DESKTOP_SETUP.title}</DialogTitle>
          <DialogDescription className="truncate">{name}</DialogDescription>
        </DialogHeader>

        <section className="flex flex-col gap-3">
          <p className={LABEL_CLASS}>{DESKTOP_SETUP.useStep}</p>
          {active ? (
            <div className="flex items-start gap-3 border-t-2 border-foreground pt-3">
              <span className="mt-1 size-2.5 shrink-0 bg-signal" aria-hidden />
              <div>
                <p className={LABEL_CLASS}>{DESKTOP_SETUP.inUse}</p>
                <p className="mt-1 text-sm text-muted-foreground">{DESKTOP_SETUP.inUseNote}</p>
              </div>
            </div>
          ) : (
            <Button variant="outline" size="lg" onClick={activate} disabled={activating || !wallpaperId}>
              {activating ? <Loader2 className="animate-spin" /> : <Monitor />}
              {activating ? DESKTOP_SETUP.using : DESKTOP_SETUP.use}
            </Button>
          )}
        </section>

        {commands ? (
          <section className="flex flex-col gap-3 border-t border-border pt-4">
            <p className={LABEL_CLASS}>{DESKTOP_SETUP.installStep}</p>
            <ToggleGroup
              type="single"
              variant="outline"
              spacing={0}
              value={platform}
              onValueChange={(next) => isDesktopPlatform(next) && setPlatform(next)}
              aria-label={DESKTOP_SETUP.platformLabel}
              className="w-full"
            >
              {DESKTOP_SETUP.platforms.map((option) => (
                <ToggleGroupItem
                  key={option.value}
                  value={option.value}
                  className="h-9 flex-1 shrink border-foreground text-xs font-semibold data-[state=on]:bg-foreground data-[state=on]:text-background"
                >
                  {option.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
            <p className="text-sm text-muted-foreground">{DESKTOP_SETUP.installHint[platform]}</p>
            <CommandBlock label={DESKTOP_SETUP.platforms.find((option) => option.value === platform)!.label} command={commands.install} />
            <p className="text-sm text-muted-foreground">{DESKTOP_SETUP.refreshNote}</p>
            {platform === "macos" ? <p className="text-sm text-muted-foreground">{DESKTOP_SETUP.spacesNote}</p> : null}
            <details className="group border-t border-border pt-3">
              <summary className={cn(LABEL_CLASS, "cursor-pointer text-muted-foreground hover:text-foreground")}>
                {DESKTOP_SETUP.uninstall}
              </summary>
              <div className="mt-3">
                <CommandBlock label={DESKTOP_SETUP.uninstall} command={commands.uninstall} />
              </div>
            </details>
          </section>
        ) : null}

        <div className="flex justify-end border-t border-border pt-4">
          <Button variant="signal" size="lg" onClick={() => onOpenChange(false)}>
            {DESKTOP_SETUP.done}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
