"use client";

import { ArrowLeft, Pencil, RotateCcw } from "lucide-react";
import Link from "next/link";

import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/app/routes";
import { STUDIO_COPY } from "@/constants/templates/studio";
import { SAVED_NAME_MAX_LENGTH } from "@/constants/wallpapers/saved";
import type { StudioHeaderProps } from "@/types/components/templates";

export function StudioHeader({ templateName, isSavedWallpaper, name, onNameChange, onReset }: StudioHeaderProps) {
  const backLabel = isSavedWallpaper ? STUDIO_COPY.backToSaved : STUDIO_COPY.backToTemplates;

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-1 border-b border-border bg-background px-2 sm:gap-2 sm:px-4 lg:static">
      <Button variant="ghost" size="sm" className="px-2.5" asChild>
        <Link href={isSavedWallpaper ? ROUTES.wallpapers : ROUTES.templates} aria-label={backLabel}>
          <ArrowLeft />
          <span className="max-sm:hidden">{backLabel}</span>
        </Link>
      </Button>
      <span aria-hidden="true" className="h-5 w-px bg-border max-sm:hidden" />
      {name === null ? (
        <h1 className="min-w-0 truncate px-2 text-base font-semibold">{templateName}</h1>
      ) : (
        <>
          <h1 className="sr-only">{templateName}</h1>
          <label className="group relative flex min-w-0 items-center">
            <span className="sr-only">{STUDIO_COPY.nameLabel}</span>
            <input
              value={name}
              maxLength={SAVED_NAME_MAX_LENGTH}
              autoComplete="off"
              spellCheck={false}
              onChange={(event) => onNameChange(event.target.value)}
              className="field-sizing-content h-10 max-w-full min-w-24 truncate rounded-lg border border-transparent bg-transparent pr-8 pl-2 text-base font-semibold outline-none hover:border-input focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring"
            />
            <Pencil
              aria-hidden="true"
              className="pointer-events-none absolute right-2.5 size-3.5 text-muted-foreground group-focus-within:hidden"
            />
          </label>
        </>
      )}
      <div className="ml-auto flex shrink-0 items-center gap-1">
        <Button variant="ghost" size="sm" onClick={onReset} aria-label={STUDIO_COPY.resetAria}>
          <RotateCcw />
          <span className="max-sm:hidden">{STUDIO_COPY.reset}</span>
        </Button>
        <ThemeToggle className="max-sm:hidden" />
      </div>
    </header>
  );
}
