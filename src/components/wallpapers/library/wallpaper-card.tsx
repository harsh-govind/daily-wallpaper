"use client";

import { Check, CopyPlus, History, Link2, Loader2, MoreHorizontal, RefreshCw, TextCursorInput, Trash2 } from "lucide-react";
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
import { WallpaperThumb } from "@/components/templates/preview/wallpaper-thumb";
import { FetchLogDialog } from "@/components/wallpapers/library/fetch-log";
import { RenameWallpaperDialog } from "@/components/wallpapers/library/rename-dialog";
import { LIBRARY_COPY, LIBRARY_DEVICE_COPY } from "@/constants/app/shell";
import { SAVE_MESSAGES, WALLPAPER_TOASTS } from "@/constants/wallpapers/saved";
import { savedImagePath, savedThumbnailPath, wallpaperPath } from "@/lib/app/routes";
import { deviceKindOf } from "@/lib/devices/screen";
import { findTemplateDefinition } from "@/lib/templates/registry";
import { activateWallpaper, duplicateWallpaper, regenerateWallpaperLink } from "@/lib/wallpapers/api-client";
import type { WallpaperCardProps } from "@/types/components/wallpapers";

export function WallpaperCard({ wallpaper, active, onDelete }: WallpaperCardProps) {
  const router = useRouter();
  const [logOpen, setLogOpen] = useState(false);
  const [renameOpen, setRenameOpen] = useState(false);
  const [regenerateOpen, setRegenerateOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [activating, setActivating] = useState(false);
  const template = findTemplateDefinition(wallpaper.templateSlug);
  const kind = deviceKindOf(wallpaper.options);
  const onDesktop = kind === "desktop";
  const copy = LIBRARY_DEVICE_COPY[kind];
  const thumb = {
    src: savedThumbnailPath(wallpaper),
    alt: LIBRARY_COPY.preview(wallpaper.name),
    sizes: "(min-width: 1024px) 210px, (min-width: 640px) 33vw, 50vw",
  };

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${savedImagePath(wallpaper.publicId)}`);
      toast.success(WALLPAPER_TOASTS.linkCopied);
    } catch {
      toast.error(LIBRARY_COPY.copyFailed);
    }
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

  return (
    <article className="flex min-w-0 flex-col">
      <Link
        href={wallpaperPath(wallpaper.id)}
        aria-label={LIBRARY_COPY.editAria(wallpaper.name)}
        className="group relative block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
      >
        {kind === "desktop" ? (
          <div className="grid aspect-[402/874] w-full place-items-center rounded-[12%/5.5%] bg-muted p-3">
            <WallpaperThumb {...thumb} kind="desktop" />
          </div>
        ) : (
          <WallpaperThumb {...thumb} />
        )}
        {active ? (
          <span className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-[13px] font-semibold text-primary-foreground">
            <Check aria-hidden="true" className="size-4 shrink-0" strokeWidth={2.5} />
            <span className="truncate">{copy.active}</span>
          </span>
        ) : null}
      </Link>

      <div className="mt-3 flex items-start gap-1">
        <div className="min-w-0 flex-1 pl-1">
          <h3 className="truncate text-base font-semibold">{wallpaper.name}</h3>
          <p className="truncate text-sm text-muted-foreground">{template?.name ?? wallpaper.templateSlug}</p>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="icon-sm" variant="ghost" aria-label={LIBRARY_COPY.more(wallpaper.name)} className="shrink-0">
              <MoreHorizontal />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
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
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={copyLink}>
              <Link2 />
              {LIBRARY_COPY.copyLink}
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setRegenerateOpen(true)}>
              <RefreshCw />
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

      <div className="mt-3 flex flex-col gap-2">
        {active ? null : (
          <Button size="sm" variant="secondary" onClick={useOnDevice} disabled={activating}>
            {activating ? <Loader2 className="animate-spin" /> : null}
            {copy.use}
          </Button>
        )}
        <Button size="sm" variant="outline" asChild>
          <Link href={wallpaperPath(wallpaper.id)}>{LIBRARY_COPY.edit}</Link>
        </Button>
      </div>

      <FetchLogDialog wallpaper={wallpaper} open={logOpen} onOpenChange={setLogOpen} />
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
              {LIBRARY_COPY.regenerateConfirm}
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
              {LIBRARY_COPY.deleteConfirm}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </article>
  );
}
