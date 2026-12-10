"use client";

import { useState } from "react";

import { SetupStepView } from "@/components/shortcuts/setup/setup-step-view";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { SETUP_STEPS, SETUP_WIZARD } from "@/constants/shortcuts/setup";
import { shortcutSetupLinks } from "@/lib/shortcuts/links";
import { cn } from "@/lib/utils";
import type { SetupWizardDialogProps } from "@/types/components/shortcuts";

const ACTIVATE_STEP = SETUP_STEPS.findIndex((step) => step.id === "activate");

export function SetupWizardDialog({ name, publicId, setup, open, onOpenChange }: SetupWizardDialogProps) {
  const [index, setIndex] = useState(0);
  const step = SETUP_STEPS[index];
  const links = publicId ? shortcutSetupLinks(setup, publicId) : null;
  const href = links && "link" in step ? links[step.link] : null;
  const last = index === SETUP_STEPS.length - 1;

  function changeOpen(next: boolean) {
    if (!next) {
      setIndex(0);
    }
    onOpenChange(next);
  }

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{SETUP_WIZARD.title}</DialogTitle>
          <DialogDescription className="truncate">{name}</DialogDescription>
        </DialogHeader>

        <div className="flex gap-1.5" aria-hidden>
          {SETUP_STEPS.map((item, position) => (
            <span
              key={item.id}
              className={cn("h-1 flex-1 rounded-full", position <= index ? "bg-foreground" : "bg-muted")}
            />
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          Step {index + 1} of {SETUP_STEPS.length}: {step.title}
        </p>

        <SetupStepView step={step} href={href} />

        {index < ACTIVATE_STEP ? (
          <Button variant="link" size="sm" className="self-center text-muted-foreground" onClick={() => setIndex(ACTIVATE_STEP)}>
            {SETUP_WIZARD.skipToActivate}
          </Button>
        ) : null}

        <div className="flex justify-between gap-2">
          <Button variant="outline" onClick={() => setIndex(index - 1)} disabled={index === 0}>
            {SETUP_WIZARD.back}
          </Button>
          <Button onClick={() => (last ? changeOpen(false) : setIndex(index + 1))}>
            {last ? SETUP_WIZARD.done : SETUP_WIZARD.next}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
