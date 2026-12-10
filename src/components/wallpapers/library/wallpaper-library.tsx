"use client";

import { ImageIcon, Plus, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";
import { WallpaperCard } from "@/components/wallpapers/library/wallpaper-card";
import { ROUTES } from "@/constants/app/routes";
import { SAVE_MESSAGES, WALLPAPER_TOASTS } from "@/constants/wallpapers/saved";
import { deleteWallpaper } from "@/lib/wallpapers/api-client";
import type { WallpaperLibraryProps } from "@/types/components/wallpapers";

export function WallpaperLibrary({ wallpapers, setup }: WallpaperLibraryProps) {
  const router = useRouter();
  const [refreshing, startRefresh] = useTransition();
  const [removed, setRemoved] = useState<string[]>([]);
  const visible = wallpapers.filter((wallpaper) => !removed.includes(wallpaper.id));

  async function remove(id: string) {
    try {
      await deleteWallpaper(id);
      setRemoved((current) => [...current, id]);
      toast.success(WALLPAPER_TOASTS.deleted);
    } catch {
      toast.error(SAVE_MESSAGES.deleteFailed);
    }
  }

  return (
    <main id="main-content" className="min-h-screen bg-background px-6 pt-5 pb-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <SiteHeader />
        <header className="flex items-start justify-between gap-4">
          <div className="min-w-0 space-y-2">
            <h1 className="text-3xl font-semibold tracking-normal">My wallpapers</h1>
            <p className="text-sm text-muted-foreground">
              Each saved wallpaper has a permanent link. Edit it anytime and your Shortcut picks up the change.{" "}
              <Link href={ROUTES.guide} className="text-foreground underline-offset-4 hover:underline">
                Setup guide
              </Link>
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <Button variant="outline" onClick={() => startRefresh(() => router.refresh())} disabled={refreshing}>
              <RefreshCw className={refreshing ? "animate-spin" : undefined} />
              Refresh
            </Button>
            <Button asChild>
              <Link href={ROUTES.templates}>
                <Plus />
                New wallpaper
              </Link>
            </Button>
          </div>
        </header>

        {visible.length ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((wallpaper) => (
              <WallpaperCard key={wallpaper.id} wallpaper={wallpaper} setup={setup} onDelete={remove} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed px-6 py-16 text-center">
            <span className="grid size-12 place-items-center rounded-full bg-muted">
              <ImageIcon className="size-5 text-muted-foreground" />
            </span>
            <div className="space-y-1">
              <h2 className="font-medium">No saved wallpapers yet</h2>
              <p className="max-w-sm text-sm text-muted-foreground">
                Pick a template, make it yours and hit Save. You get a permanent link your Shortcut can fetch every
                day.
              </p>
            </div>
            <Button asChild>
              <Link href={ROUTES.templates}>Browse templates</Link>
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}
