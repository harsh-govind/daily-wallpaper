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
import { DEVICE_LINK_COPY } from "@/constants/shortcuts/setup";
import { COPY_FEEDBACK_MS } from "@/constants/templates/studio";
import { regenerateDeviceLink } from "@/lib/profile/api-client";
import { desktopLink, personalLink } from "@/lib/shortcuts/links";
import type { DeviceLinkSectionProps } from "@/types/components/settings";

export function DeviceLinkSection({ origin, deviceKey: initialKey }: DeviceLinkSectionProps) {
  const [deviceKey, setDeviceKey] = useState(initialKey);
  const [copied, setCopied] = useState<string | null>(null);
  const [regenerating, setRegenerating] = useState(false);
  const links = [
    { label: DEVICE_LINK_COPY.label, url: personalLink(origin, deviceKey) },
    { label: DEVICE_LINK_COPY.desktopLabel, url: desktopLink(origin, deviceKey) },
  ];

  async function copy(url: string) {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      toast.error(DEVICE_LINK_COPY.copyFailed);
      return;
    }

    setCopied(url);
    window.setTimeout(() => setCopied(null), COPY_FEEDBACK_MS);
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
      <dl className="divide-y divide-border rounded-xl border border-border">
        {links.map((link) => (
          <div key={link.label} className="flex items-center gap-3 p-3 pl-4">
            <div className="min-w-0 flex-1">
              <dt className="text-sm font-medium">{link.label}</dt>
              <dd className="mt-0.5 truncate font-mono text-[13px] text-muted-foreground" title={link.url}>
                {link.url}
              </dd>
            </div>
            <Button size="sm" variant="outline" onClick={() => copy(link.url)}>
              {copied === link.url ? <Check /> : <Copy />}
              {copied === link.url ? DEVICE_LINK_COPY.copied : DEVICE_LINK_COPY.copy}
            </Button>
          </div>
        ))}
      </dl>
      <div>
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
