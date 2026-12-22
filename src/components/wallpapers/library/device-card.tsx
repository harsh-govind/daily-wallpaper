"use client";

import { Monitor, Smartphone } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { DesktopSetupDialog } from "@/components/shortcuts/desktop/desktop-setup-dialog";
import { SetupWizardDialog } from "@/components/shortcuts/setup/setup-wizard-dialog";
import { WallpaperThumb } from "@/components/templates/preview/wallpaper-thumb";
import { Button } from "@/components/ui/button";
import { UpdateStatus } from "@/components/wallpapers/library/update-status";
import { ROUTES } from "@/constants/app/routes";
import { CARD_CLASS, LIBRARY_COPY, LIBRARY_DEVICE_COPY } from "@/constants/app/shell";
import { savedThumbnailPath, wallpaperPath } from "@/lib/app/routes";
import { cn } from "@/lib/utils";
import type { DeviceCardProps } from "@/types/components/wallpapers";

export function DeviceCard({ kind, wallpaper, setup }: DeviceCardProps) {
  const [setupOpen, setSetupOpen] = useState(false);
  const copy = LIBRARY_DEVICE_COPY[kind];
  const phone = kind === "iphone";
  const Icon = phone ? Smartphone : Monitor;
  const SetupDialog = phone ? SetupWizardDialog : DesktopSetupDialog;

  return (
    <article className={cn(CARD_CLASS, "flex min-h-52 items-center gap-5 p-5 sm:gap-6")}>
      <div className={cn("shrink-0", phone ? "w-20" : "w-32 sm:w-40")}>
        {wallpaper ? (
          <WallpaperThumb
            src={savedThumbnailPath(wallpaper)}
            alt={LIBRARY_COPY.preview(wallpaper.name)}
            kind={kind}
            sizes="160px"
          />
        ) : (
          <div
            aria-hidden="true"
            className={cn(
              "grid place-items-center border-2 border-dashed border-border text-muted-foreground",
              phone ? "aspect-[402/874] rounded-[12%/5.5%]" : "aspect-[16/10] rounded-xl",
            )}
          >
            <Icon className="size-6" />
          </div>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
          <Icon aria-hidden="true" className="size-4" />
          {copy.label}
        </h3>
        {wallpaper ? (
          <>
            <Link
              href={wallpaperPath(wallpaper.id)}
              className="mt-1 block truncate rounded-sm text-lg font-semibold tracking-[-0.01em] outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
            >
              {wallpaper.name}
            </Link>
            <UpdateStatus wallpaper={wallpaper} />
            <Button
              variant={wallpaper.lastFetchedAt ? "outline" : "default"}
              size="sm"
              className="mt-4"
              onClick={() => setSetupOpen(true)}
            >
              {wallpaper.lastFetchedAt ? copy.setupAgain : copy.setup}
            </Button>
            <SetupDialog
              name={wallpaper.name}
              wallpaperId={wallpaper.id}
              setup={setup}
              open={setupOpen}
              onOpenChange={setSetupOpen}
            />
          </>
        ) : (
          <>
            <p className="mt-1 text-lg font-semibold tracking-[-0.01em]">{copy.emptyTitle}</p>
            <p className="mt-0.5 text-sm text-pretty text-muted-foreground">{copy.emptyBody}</p>
            <Button variant="outline" size="sm" className="mt-4" asChild>
              <Link href={ROUTES.templates}>{LIBRARY_COPY.emptyCta}</Link>
            </Button>
          </>
        )}
      </div>
    </article>
  );
}
