"use client";

import { Check, Copy, Loader2, RefreshCw } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { SettingsSection } from "@/components/settings/settings-section";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { LABEL_CLASS } from "@/constants/app/shell";
import { DEVICE_LINK_COPY } from "@/constants/shortcuts/setup";
import { COPY_FEEDBACK_MS } from "@/constants/templates/studio";
import { regenerateDeviceLink } from "@/lib/profile/api-client";
import { personalLink } from "@/lib/shortcuts/links";
import { cn } from "@/lib/utils";
import type { DeviceLinkSectionProps } from "@/types/components/settings";

export function DeviceLinkSection({ origin, deviceKey: initialKey }: DeviceLinkSectionProps) {
  const [deviceKey, setDeviceKey] = useState(initialKey);
  const [copied, setCopied] = useState(false);
  const [regenerating, setRegenerating] = useState(false);
  const link = personalLink(origin, deviceKey);

  async function copy() {
    await navigator.clipboard.writeText(link);
    setCopied(true);
    toast.success(DEVICE_LINK_COPY.copied);
    window.setTimeout(() => setCopied(false), COPY_FEEDBACK_MS);
  }

  async function regenerate() {
    setRegenerating(true);

    try {
      setDeviceKey(await regenerateDeviceLink());
      toast.success(DEVICE_LINK_COPY.regenerated, { description: DEVICE_LINK_COPY.regeneratedDescription });
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : DEVICE_LINK_COPY.failed);
    } finally {
      setRegenerating(false);
    }
  }

  return (
    <SettingsSection title={DEVICE_LINK_COPY.title} description={DEVICE_LINK_COPY.description}>
      <div className="flex flex-col gap-2 border-t border-foreground pt-2">
        <p className={cn(LABEL_CLASS, "text-muted-foreground")}>{DEVICE_LINK_COPY.label}</p>
        <code className="font-mono text-sm break-all">{link}</code>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button onClick={copy}>
          {copied ? <Check /> : <Copy />}
          {DEVICE_LINK_COPY.copy}
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline" disabled={regenerating}>
              {regenerating ? <Loader2 className="animate-spin" /> : <RefreshCw />}
              {regenerating ? DEVICE_LINK_COPY.regenerating : DEVICE_LINK_COPY.regenerate}
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>{DEVICE_LINK_COPY.confirmTitle}</AlertDialogTitle>
              <AlertDialogDescription>{DEVICE_LINK_COPY.confirmDescription}</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>{DEVICE_LINK_COPY.cancel}</AlertDialogCancel>
              <AlertDialogAction variant="destructive" onClick={regenerate}>
                {DEVICE_LINK_COPY.confirm}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </SettingsSection>
  );
}
