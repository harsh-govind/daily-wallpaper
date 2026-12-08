"use client";

import { Check, Copy, History, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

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
import { FetchLogDialog } from "@/components/wallpapers/library/fetch-log";
import { TEMPLATE_QUERY_KEYS } from "@/constants/templates/shared/api";
import { COPY_FEEDBACK_MS } from "@/constants/templates/studio";
import { SAVE_MESSAGES } from "@/constants/wallpapers/saved";
import { savedImagePath, templateImagePath, wallpaperPath } from "@/lib/app/routes";
import { findTemplateDefinition } from "@/lib/templates/registry";
import { cn } from "@/lib/utils";
import { formatRelativeTime, isSuccessStatus } from "@/lib/wallpapers/format";
import { savedOptionsToParams } from "@/lib/wallpapers/options";
import type { WallpaperCardProps } from "@/types/components/wallpapers";

export function WallpaperCard({ wallpaper, onDelete }: WallpaperCardProps) {
  const [copied, setCopied] = useState(false);
  const [logOpen, setLogOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const template = findTemplateDefinition(wallpaper.templateSlug);
  const thumbnailParams = savedOptionsToParams(wallpaper.options, wallpaper.timeZone);
  thumbnailParams.set(TEMPLATE_QUERY_KEYS.size, "thumb");

  async function copyLink() {
    await navigator.clipboard.writeText(`${window.location.origin}${savedImagePath(wallpaper.id)}`);
    setCopied(true);
    window.setTimeout(() => setCopied(false), COPY_FEEDBACK_MS);
  }

  const templateName = template?.name ?? wallpaper.templateSlug;
  const updated = `Updated ${formatRelativeTime(wallpaper.updatedAt)}`;
  const subtitle = wallpaper.name === templateName ? updated : `${templateName} · ${updated}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border bg-card transition-colors hover:border-foreground/20">
      <Link
        href={wallpaperPath(wallpaper.id)}
        className="flex justify-center bg-muted/40 px-6 pt-6 pb-0"
        aria-label={`Edit ${wallpaper.name}`}
      >
        <div className="relative aspect-[9/19.5] w-1/2 max-w-[150px] translate-y-3 overflow-hidden rounded-t-[22px] border-4 border-b-0 border-neutral-800 bg-black shadow-xl transition-transform group-hover:translate-y-1">
          <Image
            src={templateImagePath(wallpaper.templateSlug, thumbnailParams)}
            alt={`${wallpaper.name} preview`}
            fill
            unoptimized
            sizes="150px"
            className="object-cover object-top"
          />
        </div>
      </Link>

      <div className="relative z-10 flex flex-col gap-3 border-t bg-card p-4">
        <div className="flex items-start gap-2">
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-sm font-medium">{wallpaper.name}</h2>
            <p className="truncate text-xs text-muted-foreground" suppressHydrationWarning>
              {subtitle}
            </p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="icon-sm" variant="ghost" aria-label="More actions" className="-mt-1 -mr-1 shrink-0">
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onSelect={() => setLogOpen(true)}>
                <History />
                Fetch log
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onSelect={() => setDeleteOpen(true)}>
                <Trash2 />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <button
          type="button"
          onClick={() => setLogOpen(true)}
          className="flex items-center gap-2 text-left text-xs text-muted-foreground hover:text-foreground"
        >
          <span
            className={cn(
              "size-1.5 shrink-0 rounded-full",
              !wallpaper.lastFetchedAt
                ? "bg-muted-foreground/40"
                : isSuccessStatus(wallpaper.lastStatus)
                  ? "bg-emerald-500"
                  : "bg-destructive",
            )}
          />
          <span className="truncate" suppressHydrationWarning>
            {wallpaper.lastFetchedAt ? `Fetched ${formatRelativeTime(wallpaper.lastFetchedAt)}` : "Never fetched"}
          </span>
          <span className="ml-auto shrink-0 tabular-nums">
            {wallpaper.fetchCount.toLocaleString("en-US")} {wallpaper.fetchCount === 1 ? "fetch" : "fetches"}
          </span>
        </button>
        {wallpaper.lastError ? <p className="truncate text-xs text-destructive">{wallpaper.lastError}</p> : null}

        <div className="grid grid-cols-2 gap-2">
          <Button size="sm" onClick={copyLink}>
            {copied ? <Check /> : <Copy />}
            {copied ? "Copied" : "Copy link"}
          </Button>
          <Button size="sm" variant="outline" asChild>
            <Link href={wallpaperPath(wallpaper.id)}>
              <Pencil />
              Edit
            </Link>
          </Button>
        </div>
      </div>

      <FetchLogDialog wallpaper={wallpaper} open={logOpen} onOpenChange={setLogOpen} />
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{SAVE_MESSAGES.deleteTitle(wallpaper.name)}</AlertDialogTitle>
            <AlertDialogDescription>{SAVE_MESSAGES.deleteDescription}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={() => onDelete(wallpaper.id)}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </article>
  );
}
