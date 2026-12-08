"use client";

import { Plus, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import { WallpaperCard } from "@/components/wallpapers/library/wallpaper-card";
import { ROUTES } from "@/constants/app/routes";
import { SAVE_MESSAGES } from "@/constants/wallpapers/saved";
import { deleteWallpaper } from "@/lib/wallpapers/api-client";
import type { WallpaperLibraryProps } from "@/types/components/wallpapers";

export function WallpaperLibrary({ wallpapers }: WallpaperLibraryProps) {
  const router = useRouter();
  const [refreshing, startRefresh] = useTransition();
  const [removed, setRemoved] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const visible = wallpapers.filter((wallpaper) => !removed.includes(wallpaper.id));

  async function remove(id: string) {
    setError(null);

    try {
      await deleteWallpaper(id);
      setRemoved((current) => [...current, id]);
    } catch {
      setError(SAVE_MESSAGES.deleteFailed);
    }
  }

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <header className="flex items-start justify-between gap-4">
          <div className="min-w-0 space-y-2">
            <Link href={ROUTES.templates} className="text-sm text-muted-foreground hover:text-foreground">
              Templates
            </Link>
            <h1 className="text-3xl font-semibold tracking-normal">My wallpapers</h1>
            <p className="text-sm text-muted-foreground">
              Each saved wallpaper has a permanent link. Edit it anytime and your Shortcut picks up the change.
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

        {error ? <p className="text-sm text-destructive">{error}</p> : null}

        {visible.length ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((wallpaper) => (
              <WallpaperCard key={wallpaper.id} wallpaper={wallpaper} onDelete={remove} onError={setError} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed p-10 text-center text-sm text-muted-foreground">
            Nothing saved yet. Pick a template, customize it, and hit Save.
          </div>
        )}
      </div>
    </main>
  );
}
