"use client";

import { Check, Copy, Pencil, Trash2 } from "lucide-react";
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
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { FetchLog } from "@/components/wallpapers/library/fetch-log";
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
  const template = findTemplateDefinition(wallpaper.templateSlug);
  const thumbnailParams = savedOptionsToParams(wallpaper.options, wallpaper.timeZone);
  thumbnailParams.set(TEMPLATE_QUERY_KEYS.size, "thumb");

  async function copyLink() {
    await navigator.clipboard.writeText(`${window.location.origin}${savedImagePath(wallpaper.id)}`);
    setCopied(true);
    window.setTimeout(() => setCopied(false), COPY_FEEDBACK_MS);
  }

  return (
    <article className="flex gap-4 rounded-2xl border p-3">
      <Link
        href={wallpaperPath(wallpaper.id)}
        className="relative aspect-[9/19.5] w-24 shrink-0 overflow-hidden rounded-xl border-2 border-neutral-800 bg-black"
      >
        <Image
          src={templateImagePath(wallpaper.templateSlug, thumbnailParams)}
          alt={`${wallpaper.name} preview`}
          fill
          unoptimized
          sizes="96px"
          className="object-cover"
        />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="space-y-0.5">
          <h2 className="truncate text-base font-medium">{wallpaper.name}</h2>
          <p className="text-xs text-muted-foreground">{template?.name ?? wallpaper.templateSlug}</p>
        </div>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
          <dt className="text-muted-foreground">Last fetched</dt>
          <dd className="flex items-center gap-1.5" suppressHydrationWarning>
            {wallpaper.lastFetchedAt ? (
              <>
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    isSuccessStatus(wallpaper.lastStatus) ? "bg-emerald-500" : "bg-destructive",
                  )}
                />
                {formatRelativeTime(wallpaper.lastFetchedAt)}
              </>
            ) : (
              "Never"
            )}
          </dd>
          <dt className="text-muted-foreground">Total fetches</dt>
          <dd>{wallpaper.fetchCount.toLocaleString("en-US")}</dd>
          <dt className="text-muted-foreground">Updated</dt>
          <dd suppressHydrationWarning>{formatRelativeTime(wallpaper.updatedAt)}</dd>
        </dl>
        {wallpaper.lastError ? <p className="text-xs text-destructive">{wallpaper.lastError}</p> : null}
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="outline" onClick={copyLink}>
            {copied ? <Check /> : <Copy />}
            {copied ? "Copied" : "Copy link"}
          </Button>
          <Button size="sm" variant="outline" asChild>
            <Link href={wallpaperPath(wallpaper.id)}>
              <Pencil />
              Edit
            </Link>
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button size="sm" variant="destructive">
                <Trash2 />
                Delete
              </Button>
            </AlertDialogTrigger>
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
        </div>
        <FetchLog wallpaper={wallpaper} />
      </div>
    </article>
  );
}
