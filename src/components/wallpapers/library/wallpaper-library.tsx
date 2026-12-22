"use client";

import { Plus, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { DeviceCard } from "@/components/wallpapers/library/device-card";
import { WallpaperCard } from "@/components/wallpapers/library/wallpaper-card";
import { ROUTES } from "@/constants/app/routes";
import { LIBRARY_COPY, PAGE_TITLE_CLASS } from "@/constants/app/shell";
import { DEVICE_KINDS, SAVE_MESSAGES, WALLPAPER_TOASTS } from "@/constants/wallpapers/saved";
import { displayedActiveIds } from "@/lib/shortcuts/links";
import { savedDeviceKind } from "@/lib/wallpapers/options";
import { deleteWallpaper } from "@/lib/wallpapers/api-client";
import type { WallpaperLibraryProps } from "@/types/components/wallpapers";

export function WallpaperLibrary({ wallpapers, setup }: WallpaperLibraryProps) {
  const router = useRouter();
  const [refreshing, startRefresh] = useTransition();
  const [removed, setRemoved] = useState<string[]>([]);
  const visible = wallpapers.filter((wallpaper) => !removed.includes(wallpaper.id));
  const activeIds = displayedActiveIds(
    setup.device,
    visible.map((wallpaper) => ({ id: wallpaper.id, kind: savedDeviceKind(wallpaper.options) })),
  );

  async function remove(id: string) {
    try {
      await deleteWallpaper(id);
      setRemoved((current) => [...current, id]);
      toast.success(WALLPAPER_TOASTS.deleted);
    } catch {
      toast.error(SAVE_MESSAGES.deleteFailed);
    }
  }

  if (!visible.length) {
    return (
      <PageShell>
        <h1 className={PAGE_TITLE_CLASS}>{LIBRARY_COPY.title}</h1>
        <div className="mt-8 flex flex-col items-center rounded-3xl bg-muted px-6 py-16 text-center">
          <h2 className="text-2xl font-bold tracking-[-0.02em]">{LIBRARY_COPY.emptyTitle}</h2>
          <p className="mt-2 max-w-md leading-relaxed text-pretty text-muted-foreground">{LIBRARY_COPY.emptyBody}</p>
          <Button size="lg" className="mt-7" asChild>
            <Link href={ROUTES.templates}>{LIBRARY_COPY.emptyCta}</Link>
          </Button>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <header className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className={PAGE_TITLE_CLASS}>{LIBRARY_COPY.title}</h1>
          <p className="mt-2 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">{LIBRARY_COPY.intro}</p>
        </div>
        <Button className="self-start" asChild>
          <Link href={ROUTES.templates}>
            <Plus />
            {LIBRARY_COPY.create}
          </Link>
        </Button>
      </header>

      <section aria-labelledby="library-devices" className="mt-10">
        <div className="flex items-center justify-between gap-4">
          <h2 id="library-devices" className="text-xl font-bold tracking-[-0.015em]">
            {LIBRARY_COPY.devicesTitle}
          </h2>
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground"
            onClick={() => startRefresh(() => router.refresh())}
            disabled={refreshing}
          >
            <RefreshCw className={refreshing ? "animate-spin" : undefined} />
            {LIBRARY_COPY.refresh}
          </Button>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {DEVICE_KINDS.map((kind) => (
            <DeviceCard
              key={kind}
              kind={kind}
              setup={setup}
              wallpaper={visible.find(
                (wallpaper) => activeIds.includes(wallpaper.id) && savedDeviceKind(wallpaper.options) === kind,
              )}
            />
          ))}
        </div>
      </section>

      <section aria-labelledby="library-all" className="mt-14">
        <div className="flex items-baseline gap-3">
          <h2 id="library-all" className="text-xl font-bold tracking-[-0.015em]">
            {LIBRARY_COPY.listTitle}
          </h2>
          <span className="text-sm text-muted-foreground">{LIBRARY_COPY.count(visible.length)}</span>
        </div>
        <ul role="list" className="mt-5 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5">
          {visible.map((wallpaper) => (
            <li key={wallpaper.id}>
              <WallpaperCard wallpaper={wallpaper} active={activeIds.includes(wallpaper.id)} onDelete={remove} />
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
