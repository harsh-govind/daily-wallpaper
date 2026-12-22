"use client";

import { Check, Copy, CopyPlus, History, Link2, Loader2, Monitor, MoreHorizontal, Pencil, QrCode, Smartphone, TextCursorInput, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DesktopSetupDialog } from "@/components/shortcuts/desktop/desktop-setup-dialog";
import { SetupWizardDialog } from "@/components/shortcuts/setup/setup-wizard-dialog";
import { FetchLogDialog } from "@/components/wallpapers/library/fetch-log";
import { RenameWallpaperDialog } from "@/components/wallpapers/library/rename-dialog";
import { LABEL_CLASS, LIBRARY_COPY } from "@/constants/app/shell";
import { TEMPLATE_QUERY_KEYS } from "@/constants/templates/shared/api";
import { COPY_FEEDBACK_MS } from "@/constants/templates/studio";
import { SAVE_MESSAGES, WALLPAPER_TOASTS } from "@/constants/wallpapers/saved";
import { savedImagePath, templateImagePath, wallpaperPath } from "@/lib/app/routes";
import { deviceKindOf } from "@/lib/devices/screen";
import { findTemplateDefinition } from "@/lib/templates/registry";
import { cn } from "@/lib/utils";
import { activateWallpaper, duplicateWallpaper, regenerateWallpaperLink } from "@/lib/wallpapers/api-client";
import { formatRelativeTime, isSuccessStatus } from "@/lib/wallpapers/format";
import { savedOptionsToParams } from "@/lib/wallpapers/options";
import type { WallpaperCardProps } from "@/types/components/wallpapers";

export function WallpaperCard({ wallpaper, setup, active, position, onDelete }: WallpaperCardProps) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [logOpen, setLogOpen] = useState(false);
  const [renameOpen, setRenameOpen] = useState(false);
  const [regenerateOpen, setRegenerateOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [activating, setActivating] = useState(false);
  const template = findTemplateDefinition(wallpaper.templateSlug);
  const onDesktop = deviceKindOf(wallpaper.options) === "desktop";
  const thumbnailParams = savedOptionsToParams(wallpaper.options, wallpaper.timeZone);
  thumbnailParams.set(TEMPLATE_QUERY_KEYS.size, "thumb");

  async function copyLink() {
    await navigator.clipboard.writeText(`${window.location.origin}${savedImagePath(wallpaper.publicId)}`);
    setCopied(true);
    toast.success(WALLPAPER_TOASTS.linkCopied);
    window.setTimeout(() => setCopied(false), COPY_FEEDBACK_MS);
  }

  async function run(action: () => Promise<unknown>, message: string, description?: string) {
    try {
      await action();
      router.refresh();
      toast.success(message, { description });
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : SAVE_MESSAGES.actionFailed);
    }
  }

  async function useOnDevice() {
    setActivating(true);
    await run(
      () => activateWallpaper(wallpaper.id),
      onDesktop ? WALLPAPER_TOASTS.activatedDesktop(wallpaper.name) : WALLPAPER_TOASTS.activated(wallpaper.name),
      onDesktop ? WALLPAPER_TOASTS.activatedDesktopDescription : WALLPAPER_TOASTS.activatedDescription,
    );
    setActivating(false);
  }

  const templateName = template?.name ?? wallpaper.templateSlug;
  const SetupDialog = onDesktop ? DesktopSetupDialog : SetupWizardDialog;
  const SetupIcon = onDesktop ? Monitor : QrCode;
  const fetchState = !wallpaper.lastFetchedAt ? "never" : isSuccessStatus(wallpaper.lastStatus) ? "ok" : "failed";

  return (
    <article className="group flex min-w-0 flex-col">
      <Link
        href={wallpaperPath(wallpaper.id)}
        className="relative block aspect-[9/19.5] w-full overflow-hidden border border-border bg-paper-2 transition-colors group-hover:border-foreground"
        aria-label={LIBRARY_COPY.editAria(wallpaper.name)}
      >
        <Image
          src={templateImagePath(wallpaper.templateSlug, thumbnailParams)}
          alt={LIBRARY_COPY.preview(wallpaper.name)}
          fill
          unoptimized
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={onDesktop ? "object-contain object-center" : "object-cover object-top"}
        />
      </Link>

      <div className="mt-3.5 flex flex-col gap-3 border-t border-foreground pt-2">
        <div className="flex items-start gap-3">
          <span className="pt-1 text-xs font-bold text-muted-foreground tabular-nums">{LIBRARY_COPY.index(position)}</span>
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-base font-bold tracking-[-0.01em]">{wallpaper.name}</h2>
            <p className={cn(LABEL_CLASS, "mt-1 truncate text-muted-foreground")}>
              {templateName} · {onDesktop ? `${LIBRARY_COPY.desktop} · ` : ""}{LIBRARY_COPY.refreshed}
            </p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="icon-sm" variant="ghost" aria-label={LIBRARY_COPY.more} className="-mr-1 shrink-0">
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onSelect={() => setQrOpen(true)}>
                <SetupIcon />
                {onDesktop ? LIBRARY_COPY.setupDesktop : LIBRARY_COPY.setup}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setRenameOpen(true)}>
                <TextCursorInput />
                {LIBRARY_COPY.rename}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => run(() => duplicateWallpaper(wallpaper.id), WALLPAPER_TOASTS.duplicated)}>
                <CopyPlus />
                {LIBRARY_COPY.duplicate}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setLogOpen(true)}>
                <History />
                {LIBRARY_COPY.fetchLog}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setRegenerateOpen(true)}>
                <Link2 />
                {LIBRARY_COPY.regenerate}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onSelect={() => setDeleteOpen(true)}>
                <Trash2 />
                {LIBRARY_COPY.delete}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <button
          type="button"
          onClick={() => setLogOpen(true)}
          className="flex items-center gap-2 border-t border-border pt-2 text-left text-[13px] text-muted-foreground hover:text-foreground"
        >
          <span
            className={cn(
              "size-2 shrink-0",
              fetchState === "never" ? "bg-paper-2" : fetchState === "ok" ? "bg-foreground" : "bg-signal",
            )}
          />
          {fetchState === "never" ? null : (
            <span className="sr-only">{fetchState === "ok" ? LIBRARY_COPY.fetchOk : LIBRARY_COPY.fetchFailed}</span>
          )}
          <span className="truncate" suppressHydrationWarning>
            {wallpaper.lastFetchedAt
              ? LIBRARY_COPY.fetched(formatRelativeTime(wallpaper.lastFetchedAt))
              : LIBRARY_COPY.neverFetched}
          </span>
          <span className="ml-auto shrink-0 tabular-nums">{LIBRARY_COPY.fetches(wallpaper.fetchCount)}</span>
        </button>
        {wallpaper.lastError ? <p className="truncate text-xs text-destructive">{wallpaper.lastError}</p> : null}
        <p className="text-xs text-muted-foreground" suppressHydrationWarning>
          {LIBRARY_COPY.updated(formatRelativeTime(wallpaper.updatedAt))}
        </p>

        {active ? (
          <p className={cn(LABEL_CLASS, "flex h-7 items-center gap-2 border border-foreground px-2.5")}>
            <span className="size-2 shrink-0 bg-signal" aria-hidden />
            {onDesktop ? LIBRARY_COPY.onDesktop : LIBRARY_COPY.onIphone}
          </p>
        ) : (
          <Button size="sm" variant="outline" onClick={useOnDevice} disabled={activating}>
            {activating ? <Loader2 className="animate-spin" /> : onDesktop ? <Monitor /> : <Smartphone />}
            {onDesktop ? LIBRARY_COPY.useOnDesktop : LIBRARY_COPY.useOnIphone}
          </Button>
        )}

        <div className="flex gap-2">
          <Button size="sm" className="flex-1" onClick={copyLink}>
            {copied ? <Check /> : <Copy />}
            {copied ? LIBRARY_COPY.copied : LIBRARY_COPY.copyLink}
          </Button>
          <Button size="sm" variant="outline" className="flex-1" asChild>
            <Link href={wallpaperPath(wallpaper.id)}>
              <Pencil />
              {LIBRARY_COPY.edit}
            </Link>
          </Button>
          <Button size="icon-sm" variant="outline" aria-label={onDesktop ? LIBRARY_COPY.setupDesktopAria : LIBRARY_COPY.setupAria} onClick={() => setQrOpen(true)}>
            <SetupIcon />
          </Button>
        </div>
      </div>

      <FetchLogDialog wallpaper={wallpaper} open={logOpen} onOpenChange={setLogOpen} />
      <SetupDialog
        name={wallpaper.name}
        wallpaperId={wallpaper.id}
        setup={setup}
        open={qrOpen}
        onOpenChange={setQrOpen}
      />
      <RenameWallpaperDialog
        wallpaper={wallpaper}
        open={renameOpen}
        onOpenChange={setRenameOpen}
        onRenamed={() => router.refresh()}
      />
      <AlertDialog open={regenerateOpen} onOpenChange={setRegenerateOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{SAVE_MESSAGES.regenerateTitle}</AlertDialogTitle>
            <AlertDialogDescription>{SAVE_MESSAGES.regenerateDescription}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{LIBRARY_COPY.cancel}</AlertDialogCancel>
            <AlertDialogAction onClick={() => run(
                  () => regenerateWallpaperLink(wallpaper.id),
                  WALLPAPER_TOASTS.linkRegenerated,
                  WALLPAPER_TOASTS.linkRegeneratedDescription,
                )}>
              Regenerate
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{SAVE_MESSAGES.deleteTitle(wallpaper.name)}</AlertDialogTitle>
            <AlertDialogDescription>{SAVE_MESSAGES.deleteDescription}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{LIBRARY_COPY.cancel}</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={() => onDelete(wallpaper.id)}>
              {LIBRARY_COPY.delete}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </article>
  );
}
