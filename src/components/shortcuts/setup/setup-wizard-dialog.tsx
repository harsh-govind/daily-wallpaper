"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { SetupStepActions } from "@/components/shortcuts/setup/setup-step-actions";
import { SetupStepView } from "@/components/shortcuts/setup/setup-step-view";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { SETUP_STEPS, SETUP_WIZARD } from "@/constants/shortcuts/setup";
import { shortcutSetupLinks } from "@/lib/shortcuts/links";
import { cn } from "@/lib/utils";
import { activateWallpaper } from "@/lib/wallpapers/api-client";
import type { SetupWizardDialogProps } from "@/types/components/shortcuts";

const USE_STEP = SETUP_STEPS.findIndex((step) => step.id === "use");

export function SetupWizardDialog({ name, wallpaperId, setup, open, onOpenChange }: SetupWizardDialogProps) {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [activatedId, setActivatedId] = useState<string | null>(null);
  const [activating, setActivating] = useState(false);
  const step = SETUP_STEPS[index];
  const links = setup.device ? shortcutSetupLinks(setup, setup.device.key) : null;
  const active = Boolean(wallpaperId) && (activatedId === wallpaperId || setup.device?.activeWallpaperId === wallpaperId);
  const last = index === SETUP_STEPS.length - 1;

  function changeOpen(next: boolean) {
    if (!next) {
      setIndex(0);
    }
    onOpenChange(next);
  }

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
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="border-b-2 border-foreground pb-3">
          <DialogTitle className="text-2xl font-extrabold tracking-[-0.04em]">{SETUP_WIZARD.title}</DialogTitle>
          <DialogDescription className="truncate">{name}</DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase" aria-hidden>
            {SETUP_WIZARD.stepLabel(index + 1, SETUP_STEPS.length)}
          </p>
          <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${SETUP_STEPS.length}, minmax(0, 1fr))` }} aria-hidden>
            {SETUP_STEPS.map((item, position) => (
              <span
                key={item.id}
                className={cn(
                  "h-1",
                  position < index ? "bg-foreground" : position === index ? "bg-signal" : "bg-border",
                )}
              />
            ))}
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          {SETUP_WIZARD.stepStatus(index + 1, SETUP_STEPS.length, step.title)}
        </p>

        <SetupStepView step={step}>
          {links ? (
            <SetupStepActions
              step={step}
              links={links}
              active={active}
              activating={activating}
              onActivate={activate}
            />
          ) : null}
        </SetupStepView>

        {index < USE_STEP ? (
          <Button variant="link" size="sm" className="self-center text-muted-foreground" onClick={() => setIndex(USE_STEP)}>
            {SETUP_WIZARD.skipToUse}
          </Button>
        ) : null}

        <div className="flex justify-between gap-2 border-t border-border pt-4">
          <Button variant="outline" size="lg" onClick={() => setIndex(index - 1)} disabled={index === 0}>
            {SETUP_WIZARD.back}
          </Button>
          <Button variant="signal" size="lg" onClick={() => (last ? changeOpen(false) : setIndex(index + 1))}>
            {last ? SETUP_WIZARD.done : SETUP_WIZARD.next}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
