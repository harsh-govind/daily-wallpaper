"use client";

import { Plus, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { WallpaperCard } from "@/components/wallpapers/library/wallpaper-card";
import { ROUTES } from "@/constants/app/routes";
import { LABEL_CLASS, LIBRARY_COPY, NUMERAL_CLASS } from "@/constants/app/shell";
import { SAVE_MESSAGES, WALLPAPER_TOASTS } from "@/constants/wallpapers/saved";
import { displayedActiveIds } from "@/lib/shortcuts/links";
import { savedDeviceKind } from "@/lib/wallpapers/options";
import { deleteWallpaper } from "@/lib/wallpapers/api-client";
import { cn } from "@/lib/utils";
import type { WallpaperLibraryProps } from "@/types/components/wallpapers";
import { SignalStop } from "@/components/brand/signal-stop";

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

  return (
    <PageShell>
      <header className="grid grid-cols-1 gap-8 pt-10 pb-16 md:grid-cols-12 md:gap-5 md:pt-14 md:pb-20">
        <div className="min-w-0 md:col-span-6">
          <div className={cn(LABEL_CLASS, "flex justify-between gap-4 border-t border-foreground pt-2 text-muted-foreground")}>
            <span>{LIBRARY_COPY.label}</span>
            <span>{LIBRARY_COPY.countLabel(visible.length)}</span>
          </div>
          <p className={cn(NUMERAL_CLASS, "mt-7 -ml-[0.06em] text-[clamp(160px,24vw,340px)]")}>
            {visible.length}
            <SignalStop />
          </p>
        </div>
        <div className="flex flex-col gap-5 md:col-span-5 md:col-start-8 md:self-end">
          <h1 className="text-[clamp(34px,4vw,56px)] leading-[0.98] font-extrabold tracking-[-0.045em]">{LIBRARY_COPY.title}</h1>
          <p className="text-[17px] leading-relaxed text-muted-foreground">
            {LIBRARY_COPY.intro}{" "}
            <Link href={ROUTES.guide} className="text-foreground underline decoration-1 underline-offset-[3px] hover:text-signal">
              {LIBRARY_COPY.guide}
            </Link>
          </p>
          <div className="flex flex-wrap gap-2">
            <Button variant="signal" size="lg" asChild>
              <Link href={ROUTES.templates}>
                <Plus />
                {LIBRARY_COPY.create}
              </Link>
            </Button>
            <Button variant="outline" size="lg" onClick={() => startRefresh(() => router.refresh())} disabled={refreshing}>
              <RefreshCw className={refreshing ? "animate-spin" : undefined} />
              {LIBRARY_COPY.refresh}
            </Button>
          </div>
        </div>
      </header>

      {visible.length ? (
        <div className="grid grid-cols-1 gap-x-5 gap-y-14 border-t-2 border-foreground pt-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((wallpaper, index) => (
            <WallpaperCard
              key={wallpaper.id}
              wallpaper={wallpaper}
              setup={setup}
              active={activeIds.includes(wallpaper.id)}
              position={index + 1}
              onDelete={remove}
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 border-t-2 border-foreground pt-6 md:grid-cols-12 md:gap-5">
          <h2 className="text-2xl font-bold tracking-[-0.03em] md:col-span-4">{LIBRARY_COPY.emptyTitle}</h2>
          <div className="flex flex-col items-start gap-5 md:col-span-6 md:col-start-6">
            <p className="text-[17px] leading-relaxed text-muted-foreground">{LIBRARY_COPY.emptyBody}</p>
            <Button variant="signal" size="lg" asChild>
              <Link href={ROUTES.templates}>{LIBRARY_COPY.emptyCta}</Link>
            </Button>
          </div>
        </div>
      )}
    </PageShell>
  );
}
