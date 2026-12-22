"use client";

import { Check, CircleHelp, Download, Link2, Loader2, Monitor, MoreHorizontal, Smartphone } from "lucide-react";
import Link from "next/link";

import { GoogleLoginButton } from "@/components/auth/google-login-button";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ROUTES } from "@/constants/app/routes";
import { STUDIO_ACTIONS_COPY } from "@/constants/templates/studio";
import type { StudioActionsProps } from "@/types/components/templates";

export function StudioActions({
  onDesktop,
  requiresSignIn,
  settingUp,
  saving,
  isDirty,
  isSaved,
  canDownload,
  error,
  onSetUp,
  onSave,
  onDownload,
  onCopyLink,
}: StudioActionsProps) {
  const copy = STUDIO_ACTIONS_COPY;
  const saveLabel = saving ? copy.saving : isSaved && !isDirty ? copy.saved : copy.save;

  return (
    <div className="sticky bottom-0 z-20 flex shrink-0 flex-col gap-2.5 border-t border-border bg-background px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:static lg:px-6 lg:py-4">
      {error ? (
        <p role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}
      {requiresSignIn ? (
        <>
          <div className="flex gap-2">
            <GoogleLoginButton label={copy.signIn} size="lg" className="min-w-0 flex-1 px-4" returnHere />
            <Button size="lg" variant="outline" className="px-4" onClick={onDownload} disabled={!canDownload}>
              <Download />
              {copy.download}
            </Button>
          </div>
          <p className="text-[13px] leading-snug text-muted-foreground max-lg:hidden">{copy.signInNote}</p>
        </>
      ) : (
        <>
          <div className="flex gap-2">
            <Button size="lg" className="min-w-0 flex-1 px-3" onClick={onSetUp} disabled={settingUp}>
              {settingUp ? <Loader2 className="animate-spin" /> : onDesktop ? <Monitor /> : <Smartphone />}
              {onDesktop ? copy.setUpDesktop : copy.setUpPhone}
            </Button>
            <Button size="lg" variant="outline" className="px-4" onClick={onSave} disabled={saving || !isDirty}>
              {saving ? <Loader2 className="animate-spin" /> : isSaved && !isDirty ? <Check /> : null}
              {saveLabel}
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="size-12 px-0" aria-label={copy.more}>
                  <MoreHorizontal />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" side="top">
                <DropdownMenuItem onSelect={onDownload} disabled={!canDownload}>
                  <Download />
                  {copy.downloadImage}
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={onCopyLink}>
                  <Link2 />
                  {copy.copyLink}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href={ROUTES.guide} target="_blank">
                    <CircleHelp />
                    {copy.guide}
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <p className="text-[13px] leading-snug text-muted-foreground max-lg:hidden">
            {isDirty ? copy.unsavedNote : copy.savedNote}
          </p>
        </>
      )}
    </div>
  );
}
